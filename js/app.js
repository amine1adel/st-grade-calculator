// ========================
// SPECIALTIES DATA
// ========================
const specialties = [
    { id: 'automatique', en: 'Automation', ar: 'أتوماتيك' },
    { id: 'electromecanique', en: 'Electromechanics', ar: 'الكتروميكانيك' },
    { id: 'electronique', en: 'Electronics', ar: 'الإلكترونيك' },
    { id: 'electrotechnique', en: 'Electrotechnics', ar: 'الالكتروتكنيك' },
    { id: 'telecommunications', en: 'Telecommunications', ar: 'اتصالات' },
    { id: 'genie-civil', en: 'Civil Engineering', ar: 'هندسة مدنية' },
    { id: 'genie-procedes', en: 'Process Engineering', ar: 'هندسة الطرائق' },
    { id: 'genie-mecanique', en: 'Mechanical Engineering', ar: 'هندسة ميكانيكية' },
    { id: 'hydraulique', en: 'Hydraulics', ar: 'الري' },
    { id: 'hygiene-securite', en: 'Hygiene & Safety', ar: 'نظافة وأمن صناعي' },
    { id: 'industries-petrochimiques', en: 'Petrochemical Industries', ar: 'صناعات بتروكيميائية' },
    { id: 'hydrocarbures', en: 'Hydrocarbons', ar: 'محروقات' },
    { id: 'travaux-publics-1', en: 'Public Works', ar: 'أشغال عمومية' },
];

// First Year Modules (Same for all specialties)
const firstYearModules = {
    'S1': [
        { name: 'Analyse 1', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Algèbre 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Élément de mécanique', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Structure de la matière', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP éléments de mécanique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP structure de la matière', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Structure des ordinateurs et applications', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Dimension éthique et déontologique (les fondements)', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Les métiers en sciences et technologies', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S2': [
        { name: 'Analyse 2', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Algèbre 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Électricité et magnétisme', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Thermodynamique', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Electricité et magnétisme', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Thermodynamique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Initiation à la programmation', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Logiciels libres - open sources', coef: 2, td: false, tp: false, cc: 40, exam: 60 }
    ]
};

// Semester 3 Modules (Common for Electronique, Electrotechnique, Automatique, Telecommunications, Electromécanique)
const semester3Modules = {
    'S3': [
        { name: 'Analyse 3', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ondes et vibrations', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electronique fondamentale 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electrotechnique fondamentale 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Probabilités et statistiques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Programmation Python', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP d\'Electronique et d\'électrotechnique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Ondes et vibrations', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Energies et environnement', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Etat de l\'art du génie électrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Semester 3 — Process Engineering, Hygiene & Safety, Hydrocarbons, Petrochemical Industries
const genieChimieS3Specialties = ['genie-procedes', 'hygiene-securite', 'hydrocarbures', 'industries-petrochimiques'];
const genieChimieS3Modules = {
    'S3': [
        { name: 'Analyse 3', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ondes et vibrations', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Mécanique des fluides', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Chimie minérale', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Probabilités et statistiques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Programmation Python', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Dessin technique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Ondes et vibrations', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'HSE Installations industrielles', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Semester 3 — Civil Engineering, Hydraulics, Mechanical Engineering, Public Works
const genieCivilS3Specialties = ['genie-civil', 'hydraulique', 'genie-mecanique', 'travaux-publics-1'];
const genieCivilS3Modules = {
    'S3': [
        { name: 'Analyse 3', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ondes et vibrations', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Mécanique des fluides 1', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Mécanique rationnelle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Probabilités et statistiques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Programmation Python', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Dessin technique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Ondes et vibrations', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Métrologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Civil Engineering — Semesters 4, 5
const genieCivilModules = {
    'S4': [
        { name: 'Mécanique des sols', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Matériaux de construction', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Analyse complexe', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Géologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'TP MDS et MDC', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'DAO (Dessin Assisté par Ordinateur)', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP RDM et MDF', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques de l\'information et de la communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Résistance des Matériaux 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Béton Armé 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Charpente Métallique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Mécanique des Sols 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Matériaux de Construction 2', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Topographie', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Mécanique des sols 2', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Matériaux de Construction 2', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Dessin du BTP', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Hydraulique générale', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Techniques et règles de construction', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Hydraulics — Semesters 4, 5
const hydrauliqueModules = {
    'S4': [
        { name: 'Hydraulique générale I', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Hydrologie I', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Analyse complexe', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Topographie', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Dessin Assisté par Ordinateur', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Hydrologie', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Résistance des matériaux', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TIC (Techniques d\'information et de communication)', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Hydraulique générale II', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Hydrologie II', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Hydrogéologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Ouvrages hydrauliques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Mécanique des sols', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Topographie', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Traitement et épuration des eaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Mécanique des sols', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Hydraulique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Irrigation', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Notions sur les SIG (Systèmes d\'informations géographiques)', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Législation des eaux', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Public Works — Semesters 4, 5, 6
const travauxPublicsModules = {
    'S4': [
        { name: 'Mécanique des sols', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Matériaux de construction', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Analyse complexe', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Géologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'TP MDS et MDC', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'DAO (Dessin Assisté par Ordinateur)', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP RDM et MDF', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques de l\'information et de la communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Poutres et treillis', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Béton armé', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Structures métalliques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Routes 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Matériaux routiers', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Dessin technique appliqué', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Géotechnique routière', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Topographie appliquée', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Infrastructures ferroviaires', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Infrastructures souterraines', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Engins des travaux publics', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Béton armé et précontraint', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ponts', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Fondations et ouvrages en terre', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Routes 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'T.P. Matériaux routiers', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Systèmes d\'informations Géographiques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Notions sur les infrastructures aéroportuaires', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Hydraulique appliquée', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Mechanical Engineering — Semesters 4, 5, 6
const genieMecaniqueModules = {
    'S4': [
        { name: 'Thermodynamique 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Fabrication Mécanique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Analyse complexe', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electricité industrielle', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Dessin Assisté par Ordinateur', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Résistance des matériaux', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Fabrication Mécanique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Sciences des Matériaux', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Mécanique analytique', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Construction Mécanique 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Elasticité', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Dessin Industriel', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Conception et Fabrication Assisté par Ordinateur', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Métrologie', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Asservissement et Régulation', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Maintenance Industrielle', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Environnement et développement durable', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Construction Mécanique 2', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie des mécanismes', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Transfert thermique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Dynamique des structures', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Moteur à combustion interne', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Transferts Thermiques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Systèmes hydrauliques et pneumatiques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Matériaux non métalliques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Electronics — Semesters 4, 5, 6
const electroniqueModules = {
    'S4': [
        { name: 'Electronique fondamentale 2', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Logique combinatoire et séquentielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Composants électroniques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Mesures électriques et électroniques', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Electronique fondamentale 2', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Logique combinatoire et séquentielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Systèmes à Microprocesseurs', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Fonctions de l\'Électronique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Traitement du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Réseaux informatiques locaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Systèmes à Microprocesseurs', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Fonctions de l\'Électronique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Signal et Réseaux locaux', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Travaux Avant-projet', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Technologie des composants électroniques 2', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Technologie et fabrication des circuits intégrés', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Propagation d\'ondes et Antennes', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Asservissements continus et Régulation', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Capteurs et Instrumentation', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electronique de puissance', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electronique des impulsions', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Asservissements et Régulation', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Capteurs et Instrumentation', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Electronique de puissance et impulsions', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Dispositifs Optoélectroniques', coef: 2, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Automation — Semesters 4, 5, 6
const automatiqueModules = {
    'S4': [
        { name: 'Systèmes asservis linéaires et continus', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Logique combinatoire et séquentielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Architecture des Systèmes automatisés', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Mesures électriques et électroniques', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Systèmes asservis linéaires et continus', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Logique combinatoire et séquentielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Sécurité électrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
        
    ],
    'S5': [
        { name: 'Commande des systèmes linéaires', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electronique de puissance', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Modélisation et identification des systèmes', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Microprocesseurs et Microcontrôleurs', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Programmation en C++', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'TP Commande des systèmes linéaires', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Electronique de puissance', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Modélisation et identification des systèmes', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Microprocesseurs et microcontrôleurs', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Programmation en C++', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Normes et Certification', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Sécurité Electrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Logiciels de simulation', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Systèmes Asservis échantillonnés', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Actionneurs', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Capteurs et chaines de mesure', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Automates programmables industriels', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Bus de communication et Réseaux industriels', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Capteurs et Actionneurs', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Automates programmables industriels', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Bus de communication et Réseaux industriels', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Installations électriques en automatique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Maintenance et fiabilité', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Electromechanics — Semesters 4, 5, 6
const electromecaniqueModules = {
    'S4': [
        { name: 'Hydraulique et pneumatique', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Logique combinatoire et séquentielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Résistance des matériaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Systèmes de conversion de l\'énergie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'TP Mesures électriques et électroniques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Logique combinatoire et séquentielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Hydraulique et pneumatique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Dessin Technique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Electronique de puissance', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Machines électriques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Construction mécanique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Transfert thermique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Systèmes Asservis', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Electronique de puissance', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Machines électriques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Systèmes Asservis', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Schémas électriques et Appareillage', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Production de l\'énergie électrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Matériaux électrotechniques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Sécurité électrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Régulation industrielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Commande des entrainements électromécaniques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Capteurs et chaines de mesure', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Automatismes et informatique industrielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Turbomachines', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Régulation et Automatismes', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Commande', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Capteurs', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Maintenance des systèmes électromécaniques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Introduction au Moteur à combustion interne', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Electrotechnics — Semesters 4, 5, 6
const electrotechniqueModules = {
    'S4': [
        { name: 'Electrotechnique fondamentale 2', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Logique combinatoire et séquentielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Production de l\'énergie électrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Mesures électriques et électroniques', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Electrotechnique fondamentale 2', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Logique combinatoire et séquentielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Réseaux Electriques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electronique de Puissance', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Systèmes Asservis', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie du Champ Electromagnétique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Schémas et Appareillage électrique', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Réseaux Electriques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Electronique de Puissance', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Systèmes Asservis/ TP capteurs', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Capteurs et Métrologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Sécurité Electrique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Logiciels de simulation', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Commande des machines électriques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Régulation industrielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Automatismes Industriels', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Matériaux et introduction à la Haute Tension', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Commande des machines', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Régulation Industrielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Automatismes/ TP Matériaux et HT', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Protection des réseaux électriques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Maintenance Industrielle', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Telecommunications — Semesters 4, 5, 6
const telecommunicationsModules = {
    'S4': [
        { name: 'Télécommunications fondamentale', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Logique combinatoire et séquentielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Théorie du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Télécommunications et applications', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Mesures électriques et électroniques', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Télécommunications fondamentale', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Logique combinatoire et séquentielle', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Communications analogiques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Traitement du signal', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ondes et Propagation', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Systèmes et réseaux de télécommunication', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Calculateurs et interfaçage', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Ondes et Propagation', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Traitement du signal', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Communications analogiques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Téléphonie et droit de télécommunication', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Supports de transmission', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Capteurs et mesures en télécommunications', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Communications numériques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Antennes et Lignes de transmissions', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Réseaux informatiques locaux', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Codage et Théorie de l\'information', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Communications numériques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Antennes Lignes de transmissions', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP Réseaux informatiques locaux', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Optoélectronique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Sécurité de l\'information', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Process Engineering — Semesters 4, 5, 6
const genieProcedesModules = {
    'S4': [
        { name: 'Chimie des solutions', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Chimie organique', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Thermodynamique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Cinétique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Instrumentation - capteurs', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Chimie des solutions et cinétique chimique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d—"information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Transfert de Chaleur', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Transfert de Matière', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Transfert de Quantité de Mouvement', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Electrochimie', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Cinétique et catalyse homogène', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Techniques d—"analyse', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP Chimie Physique 1 et Génie chimique 1', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Bilans macroscopiques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Procédés pharmaceutiques et agroalimentaires', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Pollution air, eau et sol', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Opérations unitaires', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Thermodynamique des équilibres', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Réacteurs homogènes', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Phénomènes de surface et catalyse hétérogène', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Simulateurs de procédés', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'TP chimie physique 2 et génie chimique 2', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Procédés cryogéniques', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Corrosion', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Hygiene & Safety — Semesters 4, 5, 6
const hygieneSecuriteModules = {
    'S4': [
        { name: 'Typologie des risques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Cindynique', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Fiabilité humaine et matérielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Réglementation et normes en HSI', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Appareils de contrôle et de mesures', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Méthodes et outils en HSI', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: true, tp: false, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Sécurité incendie', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Sécurité des installations et des équipements industriels', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Toxicologie industrielle', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Protection environnement', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Approches qualitatives d\'analyse des risques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Acoustique industrielle', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Système de management intégré en HSI', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Analyse des données et Outils statistiques', coef: 2, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Développement durable', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Notions d\'écologie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Etude de cas en HSI', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Approches quantitatives d\'analyse des risques', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Assurance et tarification des risques', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Etudes de dangers et études d\'impacts', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Traitement des déchets', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Gestion de crise', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Ergonomie industrielle', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Pathologies professionnelles et accidents de travail', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Notions de simulation de crise', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Petrochemical Industries — Semesters 4, 5, 6
const industriesPetrochimiquesModules = {
    'S4': [
        { name: 'Chimie des solutions', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Chimie organique', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Thermodynamique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Cinétique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Instrumentation - capteurs', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Chimie des solutions et cinétique chimique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: false, tp: true, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Pétrochimie 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Phénomènes de surface et catalyse hétérogène', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Notions d\'Electrochimie', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Les principales Opérations unitaires', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Phénomènes de transfert', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Chimie physique (électrochimie, surface)', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP opérations unitaires', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques de traitement des eaux', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'CAO et usine virtuelle', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Energie fossile et pollution', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Economie et Management', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Pétrochimie 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Raffinage du pétrole', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Carburants et biocarburants', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Chimie des polymères', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Production des huiles de base', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Projet de Fin de Cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP : pétrochimie, raffinage, analyse', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Méthodes d\'analyse des produits pétroliers', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Technologie du gaz', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Corrosion', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

// Hydrocarbons — Semesters 4, 5, 6
const hydrocarburesModules = {
    'S4': [
        { name: 'Chimie des solutions', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Chimie organique', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Thermodynamique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Cinétique chimique', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Méthodes numériques', coef: 3, td: true, tp: true, cc: 40, exam: 60 },
        { name: 'Instrumentation - capteurs', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Chimie des solutions et cinétique chimique', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Techniques d\'information et de communication', coef: 2, td: false, tp: true, cc: 40, exam: 60 }
    ],
    'S5': [
        { name: 'Production 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Forage 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Géologie pétrolière', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Equipement des chantiers pétroliers 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Prévention des éruptions', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Moteur thermique', coef: 2, td: false, tp: true, cc: 40, exam: 60 },
        { name: 'Collecte et séparation', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'TP Prévention des éruptions', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'TP PVT', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Propriétés des fluides du réservoir', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Corrosion', coef: 1, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Energies renouvelables', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ],
    'S6': [
        { name: 'Forage 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Production 2', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Equipement des chantiers pétroliers 2', coef: 3, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Diagraphie', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'Projet de fin de cycle', coef: 2, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Turbomachines 1', coef: 2, td: true, tp: false, cc: 40, exam: 60 },
        { name: 'TP Equipements électriques', coef: 1, td: false, tp: true, cc: 100, exam: 0 },
        { name: 'Maintenance des puits', coef: 2, td: false, tp: false, cc: 0, exam: 100 },
        { name: 'Entrepreneuriat et start-up', coef: 1, td: false, tp: false, cc: 0, exam: 100 }
    ]
};

let currentSpecialty = null;
let currentSemester = null;
let currentProgram = null;
let modules = {};
let grades = {};

const EMPTY_MARK = '\u2014';

// ========================
// UI FUNCTIONS
// ========================
function selectFirstYear() {
    currentProgram = 'first-year';
    renderSemesters();
    showScreen('semester');
    updateBreadcrumb();
}

function goToSpecialties() {
    showScreen('specialty');
    renderSpecialties();
    updateBreadcrumb();
}

function backFromSpecialties() {
    currentProgram = null;
    currentSpecialty = null;
    showScreen('main');
    updateBreadcrumb();
}

function renderSpecialties() {
    const grid = document.getElementById('specialty-grid');
    grid.innerHTML = '';
    specialties.forEach(spec => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-item';
        btn.innerHTML = `<span class="choice-label">${spec.en}</span><span class="choice-meta" dir="rtl">${spec.ar}</span>`;
        btn.onclick = () => selectSpecialty(spec.id, spec.en);
        li.appendChild(btn);
        grid.appendChild(li);
    });
}

function selectSpecialty(id, name) {
    currentProgram = id;
    currentSpecialty = id;
    renderSemesters();
    showScreen('semester');
    updateBreadcrumb();
}

function renderSemesters() {
    const title = document.getElementById('semester-title');
    
    if (currentProgram === 'first-year') {
        title.textContent = 'First year';
    } else {
        const spec = specialties.find(s => s.id === currentProgram);
        title.textContent = spec.en;
    }
    
    const grid = document.getElementById('semester-grid');
    grid.innerHTML = '';

    let semesterOptions = [];
    if (currentProgram === 'first-year') {
        semesterOptions = [
            { label: 'Semester 1', value: 'S1' },
            { label: 'Semester 2', value: 'S2' }
        ];
    } else {
        semesterOptions = [
            { label: 'Semester 3', value: 'S3' },
            { label: 'Semester 4', value: 'S4' },
            { label: 'Semester 5', value: 'S5' },
            { label: 'Semester 6', value: 'S6' }
        ];
    }

    semesterOptions.forEach(sem => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'semester-btn';
        btn.textContent = sem.label;
        btn.onclick = () => selectSemester(sem.value);
        grid.appendChild(btn);
    });
}

function selectSemester(sem) {
    currentSemester = sem;
    loadGrades();
    loadModules();
    renderCalculator();
    showScreen('calculator');
    updateBreadcrumb();
}

function loadModules() {
    if (currentProgram === 'first-year') {
        modules = firstYearModules[currentSemester];
    } else if (currentSemester === 'S3' && genieChimieS3Specialties.includes(currentProgram)) {
        modules = genieChimieS3Modules['S3'];
    } else if (currentSemester === 'S3' && genieCivilS3Specialties.includes(currentProgram)) {
        modules = genieCivilS3Modules['S3'];
    } else if (currentSemester === 'S3') {
        modules = semester3Modules['S3'];
    } else if (currentProgram === 'electronique' && electroniqueModules[currentSemester]) {
        modules = electroniqueModules[currentSemester];
    } else if (currentProgram === 'automatique' && automatiqueModules[currentSemester]) {
        modules = automatiqueModules[currentSemester];
    } else if (currentProgram === 'electromecanique' && electromecaniqueModules[currentSemester]) {
        modules = electromecaniqueModules[currentSemester];
    } else if (currentProgram === 'electrotechnique' && electrotechniqueModules[currentSemester]) {
        modules = electrotechniqueModules[currentSemester];
    } else if (currentProgram === 'telecommunications' && telecommunicationsModules[currentSemester]) {
        modules = telecommunicationsModules[currentSemester];
    } else if (currentProgram === 'genie-procedes' && genieProcedesModules[currentSemester]) {
        modules = genieProcedesModules[currentSemester];
    } else if (currentProgram === 'hydrocarbures' && hydrocarburesModules[currentSemester]) {
        modules = hydrocarburesModules[currentSemester];
    } else if (currentProgram === 'hygiene-securite' && hygieneSecuriteModules[currentSemester]) {
        modules = hygieneSecuriteModules[currentSemester];
    } else if (currentProgram === 'industries-petrochimiques' && industriesPetrochimiquesModules[currentSemester]) {
        modules = industriesPetrochimiquesModules[currentSemester];
    } else if (currentProgram === 'genie-mecanique' && genieMecaniqueModules[currentSemester]) {
        modules = genieMecaniqueModules[currentSemester];
    } else if (currentProgram === 'genie-civil' && genieCivilModules[currentSemester]) {
        modules = genieCivilModules[currentSemester];
    } else if (currentProgram === 'hydraulique' && hydrauliqueModules[currentSemester]) {
        modules = hydrauliqueModules[currentSemester];
    } else if (currentProgram === 'travaux-publics-1' && travauxPublicsModules[currentSemester]) {
        modules = travauxPublicsModules[currentSemester];
    } else {
        modules = semester3Modules['S3'];
    }
}

function clampStoredGrade(value) {
    if (value === '' || value === undefined || value === null) return '';
    const n = parseFloat(value);
    if (isNaN(n)) return '';
    return String(Math.min(20, Math.max(0, n)));
}

function renderCalculator() {
    const tbody = document.getElementById('table-body');
    tbody.innerHTML = '';

    modules.forEach((mod, idx) => {
        const row = document.createElement('tr');
        const g = grades[idx] || {};
        const showTD = mod.td === true;
        const showTP = mod.tp === true;
        const showExam = mod.exam > 0;
        const cell = (content, cls, label) => {
            const labelAttr = label ? ` data-label="${label}"` : '';
            return `<td class="${cls || ''}"${labelAttr}>${content}</td>`;
        };
        const empty = (label) => `<td class="num empty-cell" data-label="${label}"><span class="cell-value">${EMPTY_MARK}</span></td>`;
        const input = (field) =>
            `<input type="number" class="input-field" min="0" max="20" step="0.5" inputmode="decimal" value="${clampStoredGrade(g[field])}" oninput="updateGrade(${idx}, this)" onchange="updateGrade(${idx}, this)">`;

        row.innerHTML =
            cell(`<span class="module-name">${mod.name}</span>`, 'module-cell') +
            (showTD ? cell(input('td'), 'num', 'TD') : empty('TD')) +
            (showTP ? cell(input('tp'), 'num', 'TP') : empty('TP')) +
            (showExam ? cell(input('exam'), 'num', 'Exam') : empty('Exam')) +
            cell(`<span class="cell-value">${mod.coef}</span>`, 'num', 'Coef.') +
            cell(`<span class="grade-display cell-value" id="grade-${idx}">${EMPTY_MARK}</span>`, 'num', 'Grade');

        tbody.appendChild(row);
    });

    resetResultsDisplay();
    updateCalculateButton();
}

function resetResultsDisplay() {
    modules.forEach((_, idx) => {
        const el = document.getElementById(`grade-${idx}`);
        if (el) el.textContent = EMPTY_MARK;
    });
    document.getElementById('avg').textContent = '0.00';
    const statusEl = document.getElementById('status');
    statusEl.className = 'status';
    statusEl.textContent = 'Enter all grades, then calculate.';
}

function isGradesComplete() {
    const rows = document.querySelectorAll('#table-body tr');
    return modules.every((mod, idx) => {
        const row = rows[idx];
        if (!row) return false;
        const inputs = row.querySelectorAll('input');
        let inputIdx = 0;
        const hasValue = (el) => el && el.value !== '' && !isNaN(parseFloat(el.value));

        if (mod.td) {
            if (!hasValue(inputs[inputIdx])) return false;
            inputIdx++;
        }
        if (mod.tp) {
            if (!hasValue(inputs[inputIdx])) return false;
            inputIdx++;
        }
        if (mod.exam > 0) {
            if (!hasValue(inputs[inputIdx])) return false;
        }
        return true;
    });
}

function updateCalculateButton() {
    const btn = document.getElementById('calculate-btn');
    if (btn) btn.disabled = !isGradesComplete();
}

function calculateGrades() {
    if (!isGradesComplete()) return;
    modules.forEach((_, idx) => syncGradeFromRow(idx));
    updateResults();
}

function clampGradeInput(input) {
    if (!input || input.value === '') return;

    const raw = input.value.trim();
    if (raw === '.' || /^\d+\.$/.test(raw)) return;

    const n = parseFloat(raw);
    if (isNaN(n)) {
        input.value = '';
        return;
    }
    if (n < 0) input.value = '0';
    else if (n > 20) input.value = '20';
}

function syncGradeFromRow(idx) {
    const row = document.querySelectorAll('#table-body tr')[idx];
    if (!row) return;
    const inputs = row.querySelectorAll('input');
    inputs.forEach(clampGradeInput);
    const mod = modules[idx];
    grades[idx] = {};
    let inputIdx = 0;
    if (mod.td) {
        if (inputs[inputIdx]) grades[idx].td = inputs[inputIdx].value;
        inputIdx++;
    }
    if (mod.tp) {
        if (inputs[inputIdx]) grades[idx].tp = inputs[inputIdx].value;
        inputIdx++;
    }
    if (mod.exam > 0) {
        if (inputs[inputIdx]) grades[idx].exam = inputs[inputIdx].value;
    }
    saveGrades();
}

function updateGrade(idx, input) {
    if (input) clampGradeInput(input);
    syncGradeFromRow(idx);
    updateCalculateButton();
}

function calculateModuleGrade(mod, g) {
    const clamp = (v) => Math.min(20, Math.max(0, parseFloat(v) || 0));
    const td = clamp(g.td);
    const tp = clamp(g.tp);
    const exam = clamp(g.exam);

    let ccGrade = 0;
    let final = 0;

    if (mod.td && mod.tp) {
        ccGrade = (td + tp) / 2;
    } else if (mod.td) {
        ccGrade = td;
    } else if (mod.tp) {
        ccGrade = tp;
    } else {
        ccGrade = 0;
    }

    const ccPercent = mod.cc || 40;
    const examPercent = mod.exam || 60;

    if (examPercent === 0) {
        final = ccGrade;
    } else if (ccPercent === 0) {
        final = exam;
    } else {
        final = (ccGrade * ccPercent / 100) + (exam * examPercent / 100);
    }

    return Math.max(0, Math.min(final, 20));
}

function updateResults() {
    let total = 0, totalCoef = 0;

    modules.forEach((mod, idx) => {
        const g = grades[idx] || {};
        const grade = calculateModuleGrade(mod, g);
        const el = document.getElementById(`grade-${idx}`);
        el.textContent = grade > 0 ? grade.toFixed(1) : EMPTY_MARK;

        if (grade > 0) {
            total += grade * mod.coef;
            totalCoef += mod.coef;
        }
    });

    const avg = totalCoef > 0 ? (total / totalCoef).toFixed(2) : '0.00';
    document.getElementById('avg').textContent = avg;

    const statusEl = document.getElementById('status');
    statusEl.className = 'status';
    if (parseFloat(avg) >= 10) {
        statusEl.className = 'status status-pass';
        statusEl.textContent = 'Passed';
    } else if (parseFloat(avg) >= 8) {
        statusEl.className = 'status status-warning';
        statusEl.textContent = 'Borderline (compensation possible)';
    } else {
        statusEl.className = 'status status-fail';
        statusEl.textContent = 'Below pass mark';
    }
}

function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`${name}-screen`).classList.add('active');
}

function goBack(to) {
    if (to === 'main') {
        currentProgram = null;
        currentSpecialty = null;
        currentSemester = null;
        showScreen('main');
    } else if (to === 'specialty') {
        currentSemester = null;
        showScreen('specialty');
        renderSpecialties();
    } else {
        currentSemester = null;
        showScreen('semester');
        renderSemesters();
    }
    updateBreadcrumb();
}

function updateBreadcrumb() {
    const b1 = document.getElementById('breadcrumb-1');
    const b2 = document.getElementById('breadcrumb-2');
    const b3 = document.getElementById('breadcrumb-3');

    b1.classList.remove('active');
    b2.classList.remove('active');
    b3.classList.remove('active');
    b2.hidden = true;
    b3.hidden = true;

    if (!currentProgram) {
        b1.classList.add('active');
        b1.textContent = 'Program';
        return;
    }

    b1.textContent = currentProgram === 'first-year'
        ? 'First year'
        : specialties.find(s => s.id === currentProgram).en;

    if (!currentSemester) {
        b1.classList.add('active');
        b2.hidden = false;
        b2.textContent = 'Semester';
        b2.classList.add('active');
        return;
    }

    b2.hidden = false;
    b2.textContent = 'Semester ' + currentSemester.slice(1);
    b3.hidden = false;
    b3.textContent = 'Grades';
    b3.classList.add('active');
}

// ========================
// STORAGE
// ========================
function getGradesStorageKey() {
    return `st-grades-v1-${currentProgram}-${currentSemester}`;
}

function saveGrades() {
    if (!currentProgram || !currentSemester) return;
    localStorage.setItem(getGradesStorageKey(), JSON.stringify(grades));
}

function loadGrades() {
    if (!currentProgram || !currentSemester) {
        grades = {};
        return;
    }
    grades = JSON.parse(localStorage.getItem(getGradesStorageKey()) || '{}');
}

function resetAll() {
    if (confirm('Clear all grades?')) {
        grades = {};
        saveGrades();
        renderCalculator();
    }
}

// Initialize
showScreen('main');
