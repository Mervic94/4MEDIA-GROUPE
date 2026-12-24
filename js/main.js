(function () {
  'use strict';

  var TZ = 'Africa/Porto-Novo';

  /* ==================================================
     HORLOGE EN DIRECT — fuseau de Cotonou (Bénin)
     ================================================== */

  var timeFmt = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZone: TZ
  });
  var dateFmt = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ
  });

  function tick() {
    var now = new Date();
    var t = timeFmt.format(now);
    ['clock', 'playerClock', 'radioClock'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.textContent = t; }
    });
    var dateEl = document.getElementById('date');
    if (dateEl) { dateEl.textContent = dateFmt.format(now); }
  }
  tick();
  setInterval(tick, 1000);

  function tzMinutes() {
    var p = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ
    }).format(new Date()).split(':');
    return (+p[0]) * 60 + (+p[1]);
  }

  /* ==================================================
     MENU MOBILE
     ================================================== */

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }

  /* ==================================================
     UTILITAIRES
     ================================================== */

  var toastEl = null;
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3400);
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* ==================================================
     COMPTEURS D'AUDIENCE (variation naturelle)
     ================================================== */

  function initCounters() {
    var headerCount = document.querySelector('.live-count');
    if (headerCount) {
      setInterval(function () {
        var v = parseInt((headerCount.textContent.match(/\d+/) || ['18'])[0], 10);
        var nv = v + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.3 ? 2 : 1);
        headerCount.textContent = Math.max(9, Math.min(64, nv));
      }, 4000);
    }
    var tvViewers = document.getElementById('tvViewers');
    if (tvViewers) {
      var viewers = randInt(120, 480);
      var updV = function () {
        viewers = Math.max(80, viewers + randInt(-6, 7));
        tvViewers.textContent = viewers + ' spectateurs';
      };
      updV();
      setInterval(updV, 6000);
    }
    var listeners = document.getElementById('radioListeners');
    if (listeners) {
      var aud = randInt(200, 700);
      var updA = function () {
        aud = Math.max(120, aud + randInt(-8, 9));
        listeners.textContent = aud + ' auditeurs';
      };
      updA();
      setInterval(updA, 6000);
    }
  }

  /* ==================================================
     GRILLE DES PROGRAMMES — détection du direct
     ================================================== */

  function initSchedule() {
    var rows = Array.prototype.slice.call(document.querySelectorAll('.sched-row'));
    if (!rows.length) { return; }

    var mins = tzMinutes();
    var liveRow = null, nextRow = null, nextDiff = Infinity;

    rows.forEach(function (row) {
      var st = row.getAttribute('data-start').split(':');
      var en = row.getAttribute('data-end').split(':');
      var s = (+st[0]) * 60 + (+st[1]);
      var e = (+en[0]) * 60 + (+en[1]);
      if (e <= s) { e += 1440; }

      var state = row.querySelector('.sched-state');
      row.classList.remove('sched-row--live', 'sched-row--done');

      if (mins >= s && mins < e) {
        liveRow = row;
        row.classList.add('sched-row--live');
        if (state) { state.textContent = 'EN DIRECT'; state.className = 'sched-state badge-live'; }
      } else if (mins >= e) {
        row.classList.add('sched-row--done');
        if (state) { state.textContent = 'TERMINÉ'; state.className = 'sched-state badge-done'; }
      } else {
        var d = s - mins;
        if (d >= 0 && d < nextDiff) { nextDiff = d; nextRow = row; }
        if (state) { state.textContent = 'À VENIR'; state.className = 'sched-state badge-next'; }
      }
    });

    if (nextRow) {
      var ns = nextRow.querySelector('.sched-state');
      if (ns && ns.textContent === 'À VENIR') { ns.textContent = 'PROCHAIN'; }
    }

    var liveName = liveRow ? liveRow.querySelector('b').textContent : null;
    var liveNow = document.getElementById('liveNow');
    if (liveNow) {
      liveNow.textContent = liveName ? 'EN DIRECT : ' + liveName.toUpperCase() : 'GRILLE DU JOUR';
    }
    var radioShow = document.getElementById('radioShow');
    if (radioShow) {
      radioShow.textContent = liveName
        ? 'Émission en cours : ' + liveName
        : 'Émission en cours : Nuit Calme (rediffusion)';
    }
    var nextIn = document.getElementById('nextIn');
    if (nextIn && nextRow) {
      nextIn.textContent = 'Prochain programme : ' +
        nextRow.querySelector('b').textContent + ' dans ' + Math.max(1, nextDiff) + ' min';
    }
  }

  /* ==================================================
     LECTEUR TV
     ================================================== */

  function initTv() {
    // *** Pour diffuser le vrai direct : coller l'URL du flux (HLS/DASH/MP4) ici ***
    var TV_STREAM_URL = '';

    var player = document.getElementById('player');
    var playBtn = document.getElementById('tvPlay');
    var status = document.getElementById('tvStatus');
    var video = document.getElementById('tvVideo');
    if (!player || !playBtn) { return; }

    var playing = false;

    playBtn.addEventListener('click', function () {
      if (TV_STREAM_URL) {
        if (!video) { return; }
        if (!video.src) {
          video.src = TV_STREAM_URL;
          player.classList.add('has-video');
        }
        if (video.paused) {
          video.play().catch(function () { toast('Lecture impossible : vérifiez l\u2019URL du flux.'); });
          playBtn.classList.add('is-playing');
          if (status) { status.textContent = 'DIRECT EN COURS'; }
        } else {
          video.pause();
          playBtn.classList.remove('is-playing');
          if (status) { status.textContent = 'DIRECT EN PAUSE'; }
        }
        return;
      }

      playing = !playing;
      playBtn.classList.toggle('is-playing', playing);
      if (status) {
        status.textContent = playing ? 'DIRECT — EN ATTENTE DU FLUX' : 'DIRECT — DIFFUSION EN CONTINU';
      }
      toast(playing
        ? 'Le direct vidéo sera activé dès la configuration du serveur de diffusion.'
        : 'Lecture simulée arrêtée.');
    });

    var fullBtn = document.getElementById('tvFull');
    if (fullBtn) {
      fullBtn.addEventListener('click', function () {
        var el = player;
        var req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
          if (!document.fullscreenElement) {
            (el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen())
              .catch(function () { toast('Plein écran indisponible sur cet appareil.'); });
          } else if (document.exitFullscreen) {
            document.exitFullscreen();
          }
        } else {
          toast('Plein écran non pris en charge par ce navigateur.');
        }
      });
    }

    document.querySelectorAll('[data-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-q]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        toast('Qualité sélectionnée : ' + btn.textContent);
      });
    });
  }

  /* ==================================================
     LECTEUR RADIO
     ================================================== */

  function initRadio() {
    // *** Pour diffuser le vrai direct audio : coller l'URL du flux (MP3/AAC/Icecast) ici ***
    var RADIO_STREAM_URL = '';

    var playBtn = document.getElementById('radioPlay');
    var eq = document.getElementById('radioEq');
    if (!playBtn) { return; }

    var audio = null;
    var playing = false;

    function setUi(on) {
      playBtn.classList.toggle('is-playing', on);
      playBtn.setAttribute('aria-label', on ? 'Pause' : 'Lecture');
      if (eq) { eq.classList.toggle('eq--stopped', !on); }
    }

    playBtn.addEventListener('click', function () {
      if (RADIO_STREAM_URL) {
        if (!audio) {
          audio = new Audio(RADIO_STREAM_URL);
          audio.addEventListener('error', function () {
            setUi(false);
            toast('Flux indisponible pour le moment. Nouvelle tentative plus tard.');
          });
        }
        if (audio.paused) {
          audio.play().catch(function () { toast('Lecture impossible : vérifiez l\u2019URL du flux.'); });
          setUi(true);
        } else {
          audio.pause();
          setUi(false);
        }
        return;
      }

      playing = !playing;
      setUi(playing);
      toast(playing
        ? 'Mode démo : branchez votre flux audio dans js/main.js (RADIO_STREAM_URL) pour le vrai direct.'
        : 'Lecture arrêtée.');
    });

    var vol = document.getElementById('radioVol');
    if (vol) {
      vol.addEventListener('input', function () {
        if (audio) { audio.volume = vol.value / 100; }
      });
    }

    document.querySelectorAll('[data-pod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toast('« ' + btn.getAttribute('data-pod') + ' » — le podcast sera en ligne dès l\u2019activation de l\u2019hébergement audio.');
      });
    });
  }

  /* ==================================================
     PRESSE — filtres, recherche, lecteur d'articles
     ================================================== */

  var ARTICLES = [
    {
      id: 'port', cat: 'ÉCONOMIE', date: '6 novembre 2026',
      title: 'Le port de Cotonou accélère sa modernisation pour capter les flux régionaux',
      body: [
        'Dragage du chenal, nouveau terminal à conteneurs et numérisation des procédures : la principale infrastructure portuaire béninoise se prépare à rivaliser avec les grands ports du Golfe de Guinée.',
        'L\u2019enjeu est de taille : le trafic marchandises de la sous-région — vers le Niger, le Burkina Faso, le Mali et le nord du Nigeria — passe en grande partie par les quais de Cotonou. Chaque gain de temps sur les opérations de débarquement et de dédouanement se traduit directement en compétitivité pour les importateurs comme pour les exportateurs.',
        'La numérisation avance : les manifestes électroniques et le suivi des conteneurs en temps réel réduisent les délais d\u2019attente et les contacts entre agents. Les professionnels du transport saluent cette modernisation, tout en rappelant qu\u2019elle doit s\u2019accompagner d\u2019investissements durables sur les corridors routiers qui relient le port aux capitales de l\u2019hinterland.',
        'Pour les entreprises béninoises, la mise à niveau du port ouvre de nouvelles perspectives dans la logistique, la manutention et les services auxiliaires. La formation des jeunes aux métiers portuaires apparaît désormais comme l\u2019un des chantiers majeurs pour que la croissance des flux bénéficie à l\u2019emploi local.',
        '4Presse continuera de suivre ce dossier de près, avec des enquêtes sur les corridors, les zones industrielles et les métiers émergents du fret ouest-africain.'
      ]
    },
    {
      id: 'startups', cat: 'ENTREPRENEURIAT', date: '9 novembre 2026',
      title: 'Start-ups : la scène tech béninoise attire de nouveaux investisseurs',
      body: [
        'Fintech, agri-tech, logistique et éducation en ligne : les jeunes pousses béninoises gagnent en visibilité et captent l\u2019attention d\u2019investisseurs régionaux et internationaux.',
        'Cette dynamique s\u2019appuie sur un écosystème qui se professionnalise : espaces de coworking à Cotonou, programmes d\u2019accélération, bourses à l\u2019innovation et partenariats avec les universités. Les fondateurs y trouvent un accompagnement qui dépasse le simple financement — mentorat, accès aux marchés et appui réglementaire.',
        'Le paiement mobile reste la brique essentielle de cette croissance. Les solutions locales de monnaie électronique facilitent les micro-transactions et ouvrent la voie à des services adaptés aux besoins réels des ménages et des petits commerces.',
        'Les défis restent réels : accès à l\u2019énergie et à la connexion en dehors des grandes villes, coût du financement, et besoin de talents spécialisés. Mais l\u2019énergie est là — et cette nouvelle génération d\u2019entrepreneurs entend bien faire du Bénin un acteur numérique de premier plan en Afrique de l\u2019Ouest.'
      ]
    },
    {
      id: 'ganvie', cat: 'CULTURE', date: '8 novembre 2026',
      title: 'Ganvié, la cité lacustre, veut capter le tourisme culturel de l\u2019Afrique de l\u2019Ouest',
      body: [
        'Construite sur le lac Nokoué, Ganvié intrigue et fascine : maisons sur pilotis, marchés en pirogue, pêche traditionnelle et artisanat. La cité lacustre ambitionne de devenir une destination phare du tourisme culturel ouest-africain.',
        'Les acteurs locaux — guides, pêcheurs, hôtelliers et associations — travaillent à structurer l\u2019accueil des visiteurs : circuits balisés, thématiques patrimoine et environnement, et formation des jeunes à l\u2019écotourisme.',
        'La préservation de l\u2019écosystème du lac est au cœur de la réflexion : gestion des déchets, soutien à la pisciculture et sensibilisation des communautés. Un tourisme maîtrisé peut devenir une source durable de revenus, à condition de protéger ce qui fait la singularité du site.',
        'Avec ses palimpsestes d\u2019histoire et sa vie quotidienne unique, Ganvié incarne la promesse culturelle du Bénin. Un patrimoine vivant que 4MEDIA GROUPE met en lumière au fil de ses émissions et de ses reportages.'
      ]
    },
    {
      id: 'guepards', cat: 'SPORT', date: '7 novembre 2026',
      title: 'Football : les Guépards entament un nouveau cycle de préparation',
      body: [
        'Les Guépards, sélection nationale de football, ont repris le chemin du terrain avec un double objectif : bâtir une équipe compétitive sur la durée et conjuguer l\u2019expérience des anciens avec l\u2019élan de la nouvelle génération.',
        'Le staff technique mise sur un collectif solide, une défense disciplinée et des transitions rapides. Les stages regroupent joueurs évoluant à l\u2019étranger et talents du championnat local, dans une logique de continuité et de mérite sportif.',
        'Autour du groupe national, la formation progresse : centres de perfectionnement, rencontres des jeunes catégories et montée en puissance du championnat féminin. Le football béninois cherche dans sa relève la garantie de lendemains meilleurs.',
        '4TV et 4Presse accompagneront tout ce cycle : réactions après matchs, portraits de joueurs et décryptages tactiques pour les supporters, au Bénin comme dans la diaspora.'
      ]
    },
    {
      id: 'avaries', cat: 'SOCIÉTÉ', date: '10 novembre 2026',
      title: 'Santé publique : renforcer la vigilance contre les produits avariés',
      body: [
        'La question de l\u2019écoulement des produits avariés revient régulièrement dans le débat public — denrées périmées, médicaments de contrebande ou produits d\u2019origine douteuse. Les autorités sanitaires appellent à une vigilance renforcée de tous les acteurs de la chaîne.',
        'Les professionnels des marchés et du commerce de détail sont en première ligne : contrôler les dates de péremption, garantir la chaîne du froid et signaler les circuits douteux. Des campagnes de sensibilisation rappellent ces bons réflexes aux consommateurs.',
        'Les services de contrôle poursuivent les inspections et encouragent la traçabilité, du port aux étals. L\u2019objectif : sécuriser l\u2019approvisionnement des ménages et protéger les plus fragiles face aux risques sanitaires.',
        'En tant que média de service public numérique, 4Presse relaye ces alertes et invite ses lecteurs à privilégier les circuits officiels et à dénoncer les pratiques dangereuses.'
      ]
    },
    {
      id: 'digital', cat: 'ÉCONOMIE', date: '5 novembre 2026',
      title: 'Commerce de gros : les acteurs s\u2019organisent pour passer au numérique',
      body: [
        'Suivi des stocks sur téléphone, commandes par messagerie, paiement mobile : les grossistes des grands marchés béninois adoptent progressivement les outils numériques pour gagner en efficacité.',
        'Cette transformation est progressive mais réelle. Les commerçants les plus avancés constatent une meilleure gestion de leurs marges, une réduction des pertes et un accès élargi à la clientèle des villes secondaires.',
        'Les banques et les opérateurs de monnaie électronique développent des offres dédiées : comptes marchands, micro-crédit adossé aux historiques de ventes et formation à la comptabilité simplifiée.',
        'Le défi principal reste l\u2019accompagnement : beaucoup d\u2019acteurs expriment le besoin de formations pratiques, en langues locales, pour franchir le pas sans rupture. Un chantier où les chambres consulaires et les associations professionnelles ont un rôle clé à jouer.'
      ]
    },
    {
      id: 'zemidjan', cat: 'SOCIÉTÉ', date: '4 novembre 2026',
      title: 'Mobilité urbaine : les zémidjans au cœur de la vie de Cotonou',
      body: [
        'Impossible d\u2019imaginer Cotonou sans ses zémidjans, ces taxis-motos qui assurent chaque jour des milliers de trajets. Au-delà du transport, c\u2019est toute une économie populaire qui s\u2019organise autour d\u2019eux.',
        'Des initiatives émergent pour structurer le secteur : immatriculation renforcée, formation à la sécurité routière, plateformes de réservation par application et premiers projets de motos électriques.',
        'Les zémidjanmen sont aussi des relais d\u2019information précieux dans les quartiers — ils connaissent la ville mieux que personne. Les médias locaux, dont 4RADIOFM, dialoguent régulièrement avec leurs syndicats sur les sujets qui comptent : tarifs, sécurité et santé des conducteurs.',
        'Repenser la mobilité à Cotonou, c\u2019est donc intégrer cette réalité : bus, taxis-motos et vélos doivent se compléter plutôt que de se concurrencer. Un chantier urbain majeur pour les années à venir.'
      ]
    },
    {
      id: 'musique', cat: 'CULTURE', date: '3 novembre 2026',
      title: 'Saison culturelle : la musique béninoise en tournée régionale',
      body: [
        'Concerts, festivals et showcases : la saison culturelle s\u2019annonce dense pour les artistes béninois qui enchaînent les dates à Cotonou, Abidjan, Accra et Lagos.',
        'Portés par les plateformes de streaming et les réseaux sociaux, de nombreux talents conjuguent rythmes traditionnels — vodoun, tchinkoumé, zouk béninois — et sonorités afro-beats contemporaines. Cette hybridation séduit un public de plus en plus large, au pays comme dans la diaspora.',
        'L\u2019industrie se structure : labels indépendants, managers professionnels, studios de production locaux et droits d\u2019auteur mieux défendus. Le chemin reste long, mais la dynamique est indéniable.',
        '4RADIOFM consacre chaque semaine plusieurs émissions à cette effervescence : sessions live, entretiens d\u2019artistes et playlists qui font le pont entre générations et frontières.'
      ]
    },
    {
      id: 'cedeao', cat: 'INTERNATIONAL', date: '2 novembre 2026',
      title: 'Afrique de l\u2019Ouest : vers une accélération de la libre circulation',
      body: [
        'La libre circulation des personnes et des biens reste l\u2019un des grands chantiers de l\u2019intégration ouest-africaine. Les dernières réunions régionales relancent le débat sur la carte d\u2019identité communautaire et l\u2019harmonisation des contrôles aux frontières.',
        'Pour les commerçants, les transporteurs et les familles transfrontalières, les enjeux sont concrets : réduction des tracasseries routières, reconnaissance mutuelle des documents et coopération renforcée entre douanes.',
        'Le Bénin, positionné entre le Nigeria, le Togo, le Burkina Faso et le Niger, a tout intérêt à des corridors fluides et sûrs. La modernisation des postes frontières avance, avec des guichets uniques expérimentés sur certains axes.',
        'Les analystes le rappellent : l\u2019intégration régionale sera économique avant tout. Elle passera par le commerce intra-communautaire, l\u2019électricité partagée et la formation des jeunes — autant de sujets que 4Presse suivra de près.'
      ]
    }
  ];

  function initPresse() {
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.press-card'));
    var input = document.getElementById('pressSearch');
    var countEl = document.getElementById('pressCount');
    var emptyEl = document.getElementById('pressEmpty');
    var cat = 'all';
    var q = '';

    if (!cards.length) { return; }

    function apply() {
      var visible = 0;
      cards.forEach(function (card) {
        var okCat = (cat === 'all') || card.getAttribute('data-cat') === cat;
        var okQ = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
        var show = okCat && okQ;
        card.classList.toggle('hidden', !show);
        if (show) { visible++; }
      });
      if (countEl) {
        countEl.textContent = visible + (visible > 1 ? ' articles' : ' article');
      }
      if (emptyEl) { emptyEl.classList.toggle('visible', visible === 0); }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        cat = chip.getAttribute('data-cat') || 'all';
        apply();
      });
    });

    // Lien depuis l'accueil : presse.html?cat=eco
    var param = new URLSearchParams(window.location.search).get('cat');
    if (param) {
      var target = chips.filter(function (c) { return c.getAttribute('data-cat') === param; })[0];
      if (target) { target.click(); }
    }

    if (input) {
      input.addEventListener('input', function () {
        q = input.value.trim().toLowerCase();
        apply();
      });
    }

    apply();
  }

  function initModal() {
    var modal = document.getElementById('readerModal');
    if (!modal) { return; }

    var mCat = document.getElementById('modalCat');
    var mMeta = document.getElementById('modalMeta');
    var mTitle = document.getElementById('modalTitle');
    var mBody = document.getElementById('modalContent');

    function openArticle(id) {
      var a = null;
      for (var i = 0; i < ARTICLES.length; i++) {
        if (ARTICLES[i].id === id) { a = ARTICLES[i]; break; }
      }
      if (!a) { return; }
      if (mCat) { mCat.textContent = a.cat; }
      if (mMeta) { mMeta.textContent = '4Presse · ' + a.date + ' · Rédaction 4MEDIA GROUPE'; }
      if (mTitle) { mTitle.textContent = a.title; }
      if (mBody) {
        mBody.innerHTML = '';
        a.body.forEach(function (p) {
          var el = document.createElement('p');
          el.textContent = p;
          mBody.appendChild(el);
        });
      }
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-article]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.preventDefault();
        openArticle(el.getAttribute('data-article'));
      });
      el.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { openArticle(el.getAttribute('data-article')); }
      });
    });

    modal.addEventListener('click', function (ev) {
      if (ev.target.hasAttribute && ev.target.hasAttribute('data-close')) { close(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modal.classList.contains('open')) { close(); }
    });
  }

  /* ==================================================
     FORMULAIRES (démonstration)
     ================================================== */

  function initForms() {
    document.querySelectorAll('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var email = f.querySelector('input[type="email"]');
        if (email && !email.value.trim()) {
          toast('Veuillez renseigner votre adresse e-mail.');
          return;
        }
        toast(f.getAttribute('data-demo') || 'Merci !');
        f.reset();
      });
    });
  }

  /* ==================================================
     INITIALISATION PAR PAGE
     ================================================== */

  var page = document.body.getAttribute('data-page') || '';
  if (page === 'tv') { initTv(); }
  if (page === 'radio') { initRadio(); }
  if (page === 'presse') { initPresse(); }
  initModal();
  initSchedule();
  initCounters();
  initForms();
})();
