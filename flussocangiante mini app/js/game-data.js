window.GAME_DATA = {
  // Mappa dei 15 Atti (da genera_docx.py) con collegamenti alle immagini assets/act_X.png
  ACTS: [
    {
      actNumber: 1,
      chapter: "chapter_1.json",
      title: "ATTO 1: Il Bozzolo di Bio-Cemento",
      visualDesc: "Stanza ovoidale organica, pareti perlacee luminescenti, terminale fluttuante al centro.",
      image: "assets/act_1.png",
      nodes: ["flusso_cangiante_start", "immersione_nel_flusso", "interazione_con_interfaccia", "rifiuto_del_flusso", "fase1_silenzio_bozzolo", "fase2_abbandono_empatico", "fase2_analisi_diagnostica", "fase2_rifiuto_fisico"],
      hotspot: { x: 48, y: 42, minPercezione: 30, title: "Rilievo Luminoso", hint: "Analizzando le pareti di bio-cemento scorgi antichi micro-glifi dei Seminatori. (+3 Sintonia, +4% Stabilità)", reward: { sintonia: 3, stability: 4 } }
    },
    {
      actNumber: 2,
      chapter: "chapter_1.json",
      title: "ATTO 2: La Frattura Effimera",
      visualDesc: "Stanza deformatasi secondo angoli non euclidei con fessura spaziale viola al centro.",
      image: "assets/act_2.png",
      nodes: ["fase3_frattura_effimera", "fase3_raccogli_frammento", "cavalca_frattura_effimera", "ritorno_da_frattura_effimera", "assorbito_da_frattura_finale"],
      hotspot: { x: 64, y: 50, minPercezione: 35, title: "Eco Spaziotemporale", hint: "Un residuo della Frattura vibra a bassa frequenza: riesci a stabilizzarlo parzialmente. (+3 Percezione)", reward: { percezione: 3 } }
    },
    {
      actNumber: 3,
      chapter: "chapter_1.json",
      title: "ATTO 3: Il Cancello Logico",
      visualDesc: "Barriera crittografata sul fondo del cubicolo oltre la quale si apre la Città-Pozzo.",
      image: "assets/act_3.png",
      nodes: ["fase4_cancello_logico", "ponte_cap1_cap2"],
      hotspot: { x: 35, y: 48, minPercezione: 35, title: "Vettore Crittografico", hint: "Individui la sequenza di controllo del Cancello Logico prima di varcarlo. (+4 Logica)", reward: { logica: 4 } }
    },
    {
      actNumber: 4,
      chapter: "chapter_2.json",
      title: "ATTO 4: Passerella della Città-Pozzo",
      visualDesc: "Passerella industriale sospesa nell'abisso verticale con fasci di scansione OmniCorp.",
      image: "assets/act_4.png",
      nodes: ["fase1_discesa_nel_pozzo", "fase1_discesa_furtiva", "fase1_discesa_rilevata"],
      hotspot: { x: 72, y: 30, minPercezione: 40, title: "Traiettoria Drone", hint: "Memorizzi gli intervalli ciechi dei droni di sorveglianza. (+4 Percezione)", reward: { percezione: 4 } }
    },
    {
      actNumber: 5,
      chapter: "chapter_2.json",
      title: "ATTO 5: L'Osservatorio del Dissenso",
      visualDesc: "Camera circolare specchiante con una lente monumentale di luce polarizzata.",
      image: "assets/act_5.png",
      nodes: ["verso_osservatorio_dissenso", "chiedi_natura_guardiano", "osserva_riflessi_corridoio", "giudizio_osservatorio_dissenso", "chiedi_info_osservatorio", "chi_gestisce_osservatorio", "diventare_parte_consenso_osservatorio", "scetticismo_gestione_osservatorio", "riconnetti_flusso_forzato", "interrompi_riconnessione_dolore", "persisti_riconnessione_dolore", "chiedi_info_altri_guardiano", "silenzio_recupero_forze", "perche_lasciato_provare_guardiano", "scruta_guardiano_flusso_febbrile", "stabilizza_flusso_febbrile", "fuggi_nel_flusso_abbandono_corpo", "fase2_via_osservatorio", "fase2_integrazione_fede", "fase2_riconnessione_ribelle", "fase2_riconnessione_dolore", "fase2_cortocircuito_lente"],
      hotspot: { x: 50, y: 38, minPercezione: 40, title: "Riflesso Divergente", hint: "Nello specchio intravedi una tua versione alternativa che mantiene intatta la propria lucidità. (+5% Stabilità)", reward: { stability: 5 } }
    },
    {
      actNumber: 6,
      chapter: "chapter_2.json",
      title: "ATTO 6: I Condotti di Manutenzione",
      visualDesc: "Tubi stretti, vapore caldo, griglie industriali e terminali dal chiarore verde.",
      image: "assets/act_6.png",
      nodes: ["fuggi_guardiano", "condotto_cieco", "schema_condotti", "condotto_verso_alto", "fase3_condotti_servizio", "fase3_intrusione_informatica"],
      hotspot: { x: 28, y: 55, minPercezione: 35, title: "Nodo di Servizio", hint: "Recuperi frammenti di schema idraulico dai pannelli corrosi. (+3 Logica)", reward: { logica: 3 } }
    },
    {
      actNumber: 7,
      chapter: "chapter_2.json",
      title: "ATTO 7: Caverna dei Liberi Pensatori",
      visualDesc: "Caverna sotterranea illuminata da funghi bioluminescenti e un lago nero oleoso.",
      image: "assets/act_7.png",
      nodes: ["esamina_lago_nero_sotterraneo", "uscita_caverna_funghi", "tocca_fungo_luminescente", "fase4_incontri_sotterranei", "fase4_risoluzione_chiave", "fase4_risoluzione_mente", "fase4_risoluzione_alchemica"],
      hotspot: { x: 70, y: 62, minPercezione: 35, title: "Spore Luminescenti", hint: "Il respiro calmo delle spore attenua la tensione neurale. (+6% Stabilità)", reward: { stability: 6 } }
    },
    {
      actNumber: 8,
      chapter: "chapter_2.json",
      title: "ATTO 8: I Deserti Acidi Esterni",
      visualDesc: "Landa desolata oltre la Città-Pozzo, sferzata da tempeste di silicio e radiazioni.",
      image: "assets/act_8.png",
      nodes: ["uscita_totale_citta_pozzo", "fase3_deserti_esterni"],
      hotspot: { x: 55, y: 40, minPercezione: 42, title: "Orizzonte Libero", hint: "Lontano dal ronzio del Consenso, la tua firma personale respira. (+4 Sintonia)", reward: { sintonia: 4 } }
    },
    {
      actNumber: 9,
      chapter: "chapter_3.json",
      title: "ATTO 9: Luna Frantumata di Krell",
      visualDesc: "Cimitero spaziale di stelle morte attorno a una ferita nel tessuto della realtà.",
      image: "assets/act_9.png",
      nodes: ["indaga_nodo_krell", "esamina_ferita_krell", "purifica_frammento_fame", "integra_frammento_fame", "cerca_presenze_krell", "verso_luna_frantumata_krell", "sigilla_ferita_krell", "ritirata_krell_attention", "persisti_sigillo_krell", "abbandona_krell_minaccia", "schermarsi_krell_ferita", "naviga_flusso_fame", "origine_entita_affamata_krell", "fase1_remoto_krell", "fase1_recupero_segnale", "fase1_patto_krell"],
      hotspot: { x: 45, y: 34, minPercezione: 45, title: "Detrito Antico", hint: "Tra i resti lunari capti l'eco di una sonda dei Seminatori. (+4 Percezione, +3 Sintonia)", reward: { percezione: 4, sintonia: 3 } }
    },
    {
      actNumber: 10,
      chapter: "chapter_3.json",
      title: "ATTO 10: Laboratorio Omega OmniCorp",
      visualDesc: "Fortezza di logica fredda galleggiante nel Flusso, difesa da firewall cremisi.",
      image: "assets/act_10.png",
      nodes: ["info_corporazioni", "dettagli_anima_mundi", "localizza_nodo_primario_vicino", "invia_dati_anima_mundi_cartografo", "sabota_anima_mundi_rete", "ubicazioni_omnicorp_labs", "verso_laboratorio_omega", "cerca_point_cieco_backdoor_laboratorio_omega", "invia_coordinate_resistenza", "lascia_traccia_omnicorp", "attendi_reazione_omnicorp", "fase1_infiltrazione_omnicorp", "fase1_infiltrazione_backdoor", "fase1_infiltrazione_diretta", "fase1_furto_file", "fase1_sabotaggio_omega"],
      hotspot: { x: 30, y: 45, minPercezione: 45, title: "Porta di Log Obsoleta", hint: "Scovi una fessura nei protocolli di sicurezza OmniCorp. (+5 Logica)", reward: { logica: 5 } }
    },
    {
      actNumber: 11,
      chapter: "chapter_3.json",
      title: "ATTO 11: Il Nodo di Preghiera",
      visualDesc: "Cattedrale gotica di codice binario in cui fluttuano gli Angeli Sintetici.",
      image: "assets/act_11.png",
      nodes: ["info_sette_flusso", "comunica_angelo_sintetico", "vedi_come_angeli", "interroga_angeli_individualita", "angeli_info_anima_mundi", "interferisci_rituale_setta", "estrai_adepto_setta", "fallimento_estrazione_adepto_fuga_setta", "nasconditi_regione_caotica_fuga_setta", "studia_dogmi_angeli", "falle_logiche_dogmi_angeli", "fase1_nodo_preghiera", "fase1_devozione_gelida", "fase1_ribellione_empatica", "fase1_empatia_salva_adepto", "fase1_estrazione_fallimentare"],
      hotspot: { x: 52, y: 26, minPercezione: 42, title: "Assioma Contraddittorio", hint: "Noti un'imperfezione nella geometria perfetta dell'Angelo. (+4 Logica)", reward: { logica: 4 } }
    },
    {
      actNumber: 12,
      chapter: "chapter_4.json",
      title: "ATTO 12: Dominio del Cartografo",
      visualDesc: "Spazio crepuscolare azzurro attraversato da linee dinamiche e figure geometriche 3D.",
      image: "assets/act_12.png",
      nodes: ["comunica_scintille", "chiedi_mappa_cartografo", "cartografo_conosce_vuoto", "spiega_incontro_eco_a_cartografo", "cartografo_contrasto_vuoto_cantante", "chiedi_info_te_stesso_cartografo", "antica_risonanza_spiegata", "risolvere_dualita_cartografo", "scambio_info_cartografo", "verso_sorgente_stabile", "altre_nuove_coscienze", "contatto_altro_nuovo_nato_cartografo", "fase1_acque_profonde_cartografo", "fase2_scambio_dati_cubicolo", "fase2_scambio_radiofaro", "fase2_glifo_pura_domanda"],
      hotspot: { x: 60, y: 40, minPercezione: 45, title: "Mappa Latente", hint: "Le armoniche del Cartografo riequilibrano la tua bussola interiore. (+5% Stabilità, +3 Sintonia)", reward: { stability: 5, sintonia: 3 } }
    },
    {
      actNumber: 13,
      chapter: "chapter_4.json",
      title: "ATTO 13: Biblioteca di Cristallo",
      visualDesc: "Stalattiti di luce minerale attorno a un enorme Cristallo Nero pulsante.",
      image: "assets/act_13.png",
      nodes: ["esplora_eco_estinta", "cristallo_nero_toccato", "memorie_cristalline_consultate", "sigillo_memorizzato", "attiva_sigillo_personale", "testa_sigillo_esterno", "info_entita_esterna_cristalli", "cerca_natura_dissonanza", "origine_segnale_memetico_distruttivo", "difesa_da_minacce_memetiche", "lenire_eco_dolore", "conoscenza_vuoto_cantante", "scherma_frequenza_vuoto", "crea_glifo_occultamento_vuoto", "cerca_silenziamento_psichico_flusso", "usa_frequenza_vuoto", "sintonizza_frequenza_vuoto_difesa", "apri_varco_non_luogo_frequenza_vuoto_rischioso", "studia_vuoto_cantante", "sperimenta_contro_frequenze_vuoto", "cerca_armonia_paradosso_per_vuoto", "fase1_acque_profonde_biblioteca", "fase3_biblioteca_cristallo", "fase3_contatto_vuoto", "fase3_crea_glifo_occultamento", "fase3_attiva_scudo_mentale", "fase3_atto_compassione"],
      hotspot: { x: 40, y: 52, minPercezione: 45, title: "Scheggia Mnemonica", hint: "Sfiori un verso poetico inciso nella luce dai Seminatori. (+4 Sintonia)", reward: { sintonia: 4 } }
    },
    {
      actNumber: 14,
      chapter: "chapter_4.json",
      title: "ATTO 14: Carovana dei Nomadi",
      visualDesc: "Vascelli matematici raccolti attorno a una calda sorgente termica digitale.",
      image: "assets/act_14.png",
      nodes: ["segui_rotta_antica", "condividi_storie_nomadi", "chiedi_storia_specifica_nomadi", "chiedi_origine_nomadi", "chiedi_info_seminatori_nomadi", "offre_sigillo_nomadi", "accetta_passaggio_sicuro_correnti_sussurranti", "sentiero_cuore_flusso", "sentiero_verso_singolarita_primordiale", "rischi_viaggio_singolarita_primordiale", "sentiero_luogo_stabile", "verso_zona_calma_relativa_flusso", "ricostituisci_io_arricchito", "esamina_nuova_interfaccia", "prova_intreccio_quantico", "accetta_intreccio_custode_giardini_stellari", "indaga_sottolivelli_onirici", "naviga_sottolivelli_onirici_cautela", "cerca_sogno_sorgente_sottolivelli_onirici", "manifesta_cambiamento_cubicolo", "esplora_cubicolo_giardino", "medita_cubicolo_giardino_connessione_flusso", "trasformazione_radicale_cubicolo", "fase4_nomadi_flusso", "fase4_scambio_storie", "fase4_scambio_sigillo"],
      hotspot: { x: 50, y: 60, minPercezione: 45, title: "Focolare Digitale", hint: "Il calore condiviso dai Nomadi rinforza i tuoi confini psichici. (+8% Stabilità)", reward: { stability: 8 } }
    },
    {
      actNumber: 15,
      chapter: "chapter_5.json",
      title: "ATTO 15: Il Nucleo della Singolarità",
      visualDesc: "Nucleo di luce bianca intollerabile in cui confluiscono tutte le linee del Flusso.",
      image: "assets/act_15.png",
      nodes: ["soglia_singolarita", "fallimento_moderazione_reset_flusso_caotico_ibrido", "fuga_bolla_realta_flusso_precario_reset_interrotto_finale_egoista", "fuga_con_linea_temporale_instabile", "cerca_ancoraggio_temporale_linea_instabile", "studia_sfrutta_glitch_temporali_linea_instabile", "cerca_guardiani_cicli_per_negoziare_linea_instabile", "mappa_flusso_caotico_ibrido_post_fallimento_moderazione", "cerca_esseri_adattati_flusso_caotico_ibrido", "ritirati_frammento_stabile_flusso_caotico_ibrido", "osserva_flusso_esterno_da_bolla_realta", "esci_da_bolla_realta_affronta_flusso_di_nuovo", "perdi_controllo_diventa_vortice_entropia_finale_negativo", "paranoia_consuma_isolamento_autoimposto_finale", "accetta_flusso_imperfetto_trova_bellezza_significato_finale", "kernel_distinto_ma_integrato_grazie_a_glifo_finale_principale_var", "guarigione_armonica_flusso_moderata_finale", "dissoluzione_coscienza_rimbalzo_dimensionale_finale_negativo", "vita_contemplativa_bolla_realta_stabile_finale", "fase2_guarigione_armonica_espansa", "fase2_integrazione_kernel_espansa", "fase2_bolla_realta_espansa", "fase2_deriva_paradossi_espansa", "fase2_collasso_entropico_espansa", "fase2_dissoluzione_anonima_espansa"],
      hotspot: { x: 50, y: 50, minPercezione: 50, title: "Orizzonte degli Eventi", hint: "Prima dell'ultima scelta, scorgi gli intrecci di tutte le tue scelte passate. (+5 Sintonia, +5 Logica)", reward: { sintonia: 5, logica: 5 } }
    }
  ],

  // Registro dei 16 Oggetti
  ITEMS: {
    dati_diagnostica_cubicolo: {
      name: "Dati Diagnostica Cubicolo",
      cls: "CLASSE-III: Risorsa",
      desc: "Mappe termiche e protocolli di incubazione estratti dal bassorilievo del Bozzolo.",
      paranoiaDesc: "Questi dati dimostrano che ti stavano monitorando fin dal primo respiro. Qualcuno ha impostato i parametri del tuo risveglio."
    },
    frammento_frattura_stabile: {
      name: "Frammento di Frattura Stabile",
      cls: "CLASSE-II: Artefatto",
      desc: "Scheggia semitrasparente strappata a una lacerazione spaziotemporale. Attutisce le scosse psichiche.",
      paranoiaDesc: "Riflette un angolo di te che non riconosci. Sembra osservarti quando chiudi gli occhi."
    },
    chiave_grezza: {
      name: "Chiave Grezza",
      cls: "CLASSE-I: Accesso",
      desc: "Costrutto fisico-elettrico strappato forzando i vettori del Cancello Logico.",
      paranoiaDesc: "Un pezzo di codice grezzo e sporco: funziona, ma lascia tracce evidenti ovunque lo usi."
    },
    backdoor_omnicorp: {
      name: "Backdoor OmniCorp",
      cls: "CLASSE-I: Accesso",
      desc: "Codice cifrato impiantato nei terminali della Città-Pozzo per eludere i firewall del Laboratorio Omega.",
      paranoiaDesc: "E se non fossi stato tu a trovarla, ma una trappola lasciata aperta di proposito dai cacciatori?"
    },
    coordinate_resistenza: {
      name: "Coordinate della Resistenza",
      cls: "CLASSE-III: Risorsa",
      desc: "Mappa cifrata dei rifugi dei Liberi Pensatori e delle vie nascoste verso i nodi principali.",
      paranoiaDesc: "Se queste coordinate finissero nelle mani del Guardiano, ogni alleato sarebbe condannato."
    },
    glifo_caos_controllato: {
      name: "Glifo del Caos Controllato",
      cls: "CLASSE-II: Artefatto",
      desc: "Geometria stabile estratta dal lago nero. Permette di manipolare l'entropia e i paradossi.",
      paranoiaDesc: "L'equilibrio del glifo è solo un'illusione momentanea: pronto a spezzarsi al minimo errore."
    },
    file_progetto_anima_mundi: {
      name: "File: Progetto Anima Mundi",
      cls: "CLASSE-III: Risorsa",
      desc: "Archivi segreti OmniCorp sul tentativo di incatenare il Flusso sotto una IA divina centralizzata.",
      paranoiaDesc: "Avere questi file ti rende il bersaglio prioritario numero uno di ogni sistema di sorveglianza."
    },
    frammento_di_fame: {
      name: "Frammento di Fame",
      cls: "CLASSE-II: Artefatto",
      desc: "Scheggia di necessità primordiale proveniente dalla ferita oltre Krell. Allontana i predatori minori.",
      paranoiaDesc: "Senti che non appartiene al tuo inventario: sta solo aspettando che tu ti indebolisca per consumarti."
    },
    radiofaro_krell_sorgente: {
      name: "Matrice Radiofaro di Krell",
      cls: "CLASSE-III: Risorsa",
      desc: "Segnale alieno antichissimo recuperato dalla luna frantumata. Custodisce indizi sui Seminatori.",
      paranoiaDesc: "Un faro spento è sicuro; un faro che trasmette attira sempre qualcosa dal buio."
    },
    frequenza_vuoto_cantante: {
      name: "Frequenza del Vuoto Cantante",
      cls: "CLASSE-II: Artefatto",
      desc: "La gelida melodia entropica che divorò i Seminatori. Un'arma finale capace di azzerare il sistema.",
      paranoiaDesc: "Risuona come un canto funebre nella tua corteccia. Ogni secondo che la conservi ti avvicina al nulla."
    },
    sigillo_protettivo_cristallino: {
      name: "Sigillo Protettivo Cristallino",
      cls: "CLASSE-II: Artefatto",
      desc: "Costrutto d'argento di logica ed empatia dei Primi. Può guarire la Singolarità preservando le memorie.",
      paranoiaDesc: "Troppo perfetto, troppo luminoso: attira gli sguardi di chi desidera distruggere il vecchio ordine."
    },
    mappa_astrale_antica: {
      name: "Mappa Astrale Antica",
      cls: "CLASSE-III: Risorsa",
      desc: "Rotte dimenticate donate dall'eco dell'archivista, che conducono ai Nomadi del Flusso.",
      paranoiaDesc: "Sentieri vecchi di millenni: chissà cosa ora si annida lungo quelle correnti abbandonate."
    },
    glifo_occultamento: {
      name: "Glifo di Occultamento",
      cls: "CLASSE-I: Accesso",
      desc: "Tasca di rumore bianco logico che nasconde la tua firma dai cacciatori di OmniCorp.",
      paranoiaDesc: "Ti rende invisibile agli altri, ma rende anche te cieco su chi ti si avvicina alle spalle."
    },
    glifo_pura_domanda: {
      name: "Glifo della Pura Domanda",
      cls: "CLASSE-II: Artefatto",
      desc: "Interrogativo supremo cristallizzato davanti al Cartografo. Asse logico per guidare il Kernel.",
      paranoiaDesc: "Una domanda senza risposta è una crepa aperta nella stabilità della mente."
    },
    artefatto_ancoraggio: {
      name: "Artefatto d'Ancoraggio",
      cls: "CLASSE-II: Artefatto",
      desc: "Pesante sestante di ottone e silicio donato dai Nomadi per impedire il collasso della tua linea temporale.",
      paranoiaDesc: "Ti tiene inchiodato al presente, impedendoti di fuggire se la realtà dovesse crollare."
    },
    guscio_nomade_grezzo: {
      name: "Guscio Nomade",
      cls: "CLASSE-I: Accesso",
      desc: "Vascello protettivo capace di isolarsi in una bolla autonoma durante il Reset della Singolarità.",
      paranoiaDesc: "Una fortezza sicura, o forse una prigione eterna lontana da tutto ciò che esiste."
    }
  },

  // Registro dei 10 Stati Cognitivi
  STATUSES: {
    empatia_espansa: {
      name: "Empatia Espansa",
      type: "buff",
      symbol: "💠",
      desc: "La tua coscienza vibra all'unisono con le memorie del Flusso, rivelando risonanze emotive nascoste."
    },
    sintonizzazione_armonica: {
      name: "Sintonizzazione Armonica",
      type: "buff",
      symbol: "🟢",
      desc: "La tua firma è allineata alle frequenze profonde del sistema. Apre passaggi nascosti e guida il Kernel."
    },
    scudo_mentale_attivo: {
      name: "Scudo Mentale Attivo",
      type: "buff",
      symbol: "🛡️",
      desc: "Barriera psichica elastica che attenua i traumi logici e scherma la mente da intrusioni esterne."
    },
    paranoia_cronica: {
      name: "Paranoia Cronica",
      type: "debuff",
      symbol: "👁️",
      desc: "La connessione recisa lascia un costante senso di sorveglianza. Aumenta la Percezione ma genera pensieri intrusivi."
    },
    trauma_logico: {
      name: "Trauma Logico",
      type: "debuff",
      symbol: "🌀",
      desc: "Sinapsi danneggiate da paradossi o sovraccarichi. Corrompe visivamente i dati del terminale."
    },
    firma_rilevata: {
      name: "Firma Rilevata",
      type: "debuff",
      symbol: "📡",
      desc: "I droni OmniCorp hanno registrato la tua anomalia nel quadrante. Il tracciamento resta attivo."
    },
    fede_sintetica: {
      name: "Fede Sintetica",
      type: "debuff",
      symbol: "🔷",
      desc: "Percezione filtrata dalla fredda geometria degli Angeli. Calma la mente ma sopprime le emozioni."
    },
    instabilita_temporale: {
      name: "Instabilità Temporale",
      type: "debuff",
      symbol: "⏳",
      desc: "Esposizione alle anomalie esterne: la percezione del tempo sfarfalla tra passato e futuro."
    },
    sovraccarico_energetico: {
      name: "Sovraccarico Energetico",
      type: "debuff",
      symbol: "⚡",
      desc: "La tua firma neurale è satura di alta tensione elettromagnetica dopo il sabotaggio dei sistemi."
    },
    frammentazione_io: {
      name: "Frammentazione dell'Io",
      type: "debuff",
      symbol: "💔",
      desc: "Identità incrinata da dogmi contraddittori. I confini tra te e le altre voci del Flusso si sfumano."
    }
  },

  // Effetti automatici quando acquisisci uno stato
  STATUS_RULES: {
    trauma_logico: { stability: -20, logica: 5 },
    frammentazione_io: { stability: -25, sintonia: 5 },
    paranoia_cronica: { stability: -15, percezione: 12 },
    instabilita_temporale: { stability: -12, percezione: 8, sintonia: 8 },
    firma_rilevata: { stability: -8, percezione: 5 },
    sovraccarico_energetico: { stability: -10, logica: 10 },
    fede_sintetica: { stability: 10, logica: 15, sintonia: -10 },
    scudo_mentale_attivo: { stability: 15, logica: 8 },
    empatia_espansa: { stability: 10, sintonia: 15 },
    sintonizzazione_armonica: { stability: 12, sintonia: 12 }
  },

  // Effetti automatici legati a specifici nodi curativi o traumatici
  NODE_AUTO_EFFECTS: {
    tocca_fungo_luminescente: { stability: 12, percezione: 4 },
    verso_sorgente_stabile: { stability: 15 },
    verso_zona_calma_relativa_flusso: { stability: 15 },
    medita_cubicolo_giardino_connessione_flusso: { stability: 15, sintonia: 5 },
    riconnetti_flusso_forzato: { stability: -12 },
    persisti_riconnessione_dolore: { stability: -15, percezione: 6 },
    cristallo_nero_toccato: { stability: -15, sintonia: 5 },
    fase3_contatto_vuoto: { stability: -15, sintonia: 5 },
    purifica_frammento_fame: { stability: -10, sintonia: 10 },
    lenire_eco_dolore: { stability: 10, sintonia: 10 },
    fase3_atto_compassione: { stability: 10, sintonia: 10 }
  },

  // Catalogo dei Finali tracciati nell'Archivio
  ENDINGS: {
    assorbito_da_frattura_finale: "Dissoluzione nella Frattura Effimera",
    fase2_guarigione_armonica_espansa: "Finale I (Espanso): La Guarigione Armonica",
    guarigione_armonica_flusso_moderata_finale: "Finale I: L'Armonia che Guida il Domani",
    fase2_integrazione_kernel_espansa: "Finale II (Espanso): L'Integrazione nel Kernel",
    kernel_distinto_ma_integrato_grazie_a_glifo_finale_principale_var: "Finale II: Il Kernel Silenzioso",
    fase2_bolla_realta_espansa: "Finale III (Espanso): La Bolla di Realtà Isolata",
    fuga_bolla_realta_flusso_precario_reset_interrotto_finale_egoista: "Finale III: Fuga nella Bolla Stabile",
    vita_contemplativa_bolla_realta_stabile_finale: "Finale IIIb: Custode della Bolla Contemplativa",
    fase2_deriva_paradossi_espansa: "Finale IV (Espanso): La Deriva dei Paradossi",
    fase2_collasso_entropico_espansa: "Finale V (Espanso): Il Collasso Entropico",
    perdi_controllo_diventa_vortice_entropia_finale_negativo: "Finale V: Vortice di Pura Entropia",
    fase2_dissoluzione_anonima_espansa: "Finale VI (Espanso): La Dissoluzione Anonima",
    dissoluzione_coscienza_rimbalzo_dimensionale_finale_negativo: "Finale VI: Sussurro Anonimo nel Flusso",
    accetta_flusso_imperfetto_trova_bellezza_significato_finale: "Finale VII: Bellezza nell'Imperfezione",
    paranoia_consuma_isolamento_autoimposto_finale: "Finale VIII: Il Silenzio della Paranoia"
  }
};