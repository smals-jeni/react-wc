export const supportResponse = {
    "exchangeId": "5304b684-4439-4a35-b14d-72eea390f6bc",
    "responseId": "AB16",
    "request": {
        "indication": {
            "id": "1086b5de-a7e0-44ca-9798-b2cad0f87acf",
            "system": "https://www.ehealth.fgov.be/standards/fhir/pss/CodeSystem/PSSIndications",
            "code": "ACUTE_KEELPIJN",
            "translations": [
                {
                    "language": "FR",
                    "value": "Mal de gorge aigus"
                },
                {
                    "language": "NL",
                    "value": "Acute keelpijn"
                }
            ]
        },
        "supportParameterValues": [
            {
                "identifier": {
                    "id": "33e95be2-0a46-4348-981e-b9c843630112",
                    "system": "PSS",
                    "code": "sp_alertSignals_ast",
                    "translations": [
                        {
                            "language": "NL",
                            "value": "Alarmsignalen (ernstige stridor, respiratoire insufficiëntie of ernstige slikklachten)"
                        },
                        {
                            "language": "FR",
                            "value": "Signaux d’alarme (stridor sévère, insuffisance respiratoire ou difficultés de déglutition sévères)"
                        }
                    ]
                },
                "patientVariableValues": []
            },
            {
                "identifier": {
                    "id": "e86fb0e2-ce71-4e01-bde4-6bed06633d4a",
                    "system": "PSS",
                    "code": "sp_riskPatient_ast",
                    "translations": [
                        {
                            "language": "NL",
                            "value": "Risicopatiënt"
                        },
                        {
                            "language": "FR",
                            "value": "Patient à risque"
                        }
                    ]
                },
                "patientVariableValues": [
                    {
                        "identifier": {
                            "id": "da7adba2-2af9-9231-a61f-d3a81182c337",
                            "system": "PSS",
                            "code": "pv_compromisedImmuneSystem",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "Gecompromitteerd immuunsysteem "
                                },
                                {
                                    "language": "FR",
                                    "value": "Immunosuppression / système immunitaire déprimé "
                                }
                            ]
                        },
                        "value": "false"
                    },
                    {
                        "identifier": {
                            "id": "3872cc76-f2a1-94b1-c754-15354f0a9635",
                            "system": "PSS",
                            "code": "pv_oncologyPatient",
                            "translations": [
                                {
                                    "language": "FR",
                                    "value": "Patient oncologique "
                                },
                                {
                                    "language": "NL",
                                    "value": "Oncologische patiënt "
                                }
                            ]
                        },
                        "value": "true"
                    },
                    {
                        "identifier": {
                            "id": "5d8c236c-c01a-4805-baa6-bc5a72270ed5",
                            "system": "PSS",
                            "code": "pv_AcuteJointRheumatism_ast",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "Voorgeschiedenis van acuut gewrichtsreuma"
                                },
                                {
                                    "language": "FR",
                                    "value": "Antécédents de rhumatisme articulaire aigu"
                                }
                            ]
                        },
                        "value": "false"
                    },
                    {
                        "identifier": {
                            "id": "a26b7ab2-bbe1-4158-bee3-9995cba43e84",
                            "system": "PSS",
                            "code": "pv_recentProthesticSurg_ast",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "Recente prothesechirurgie"
                                },
                                {
                                    "language": "FR",
                                    "value": "Chirurgie prothétique récente"
                                }
                            ]
                        },
                        "value": "false"
                    },
                    {
                        "identifier": {
                            "id": "abddf6d8-091d-4bab-9c38-224e76473ae0",
                            "system": "PSS",
                            "code": "pv_heartValveDisease_ast",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "Patiënten met hartkleplijden met risico op endocarditis"
                                },
                                {
                                    "language": "FR",
                                    "value": "Patient atteint de valvulopathie cardiaque avec risque d’endocardite"
                                }
                            ]
                        },
                        "value": "false"
                    }
                ]
            },
            {
                "identifier": {
                    "id": "337bfb40-2393-4be5-a25a-f0c3406a503e",
                    "system": "PSS",
                    "code": "sp_exc_penicillinAllergy",
                    "translations": [
                        {
                            "language": "NL",
                            "value": "Penicilline allergie"
                        },
                        {
                            "language": "FR",
                            "value": "Allergie à la pénicilline"
                        }
                    ]
                },
                "patientVariableValues": [
                    {
                        "identifier": {
                            "id": "ebc0a6f2-a770-fd17-154c-f77c2fb03733",
                            "system": "PSS",
                            "code": "pv_nonIgEMediatedPeniAllergy",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "Niet IgE gemedieerde penicilline allergie"
                                },
                                {
                                    "language": "FR",
                                    "value": "Allergie à la pénicilline non IgE médiée"
                                }
                            ]
                        },
                        "value": "false"
                    },
                    {
                        "identifier": {
                            "id": "4d5ebafc-80c4-65f4-5061-8e394d9430c3",
                            "system": "PSS",
                            "code": "pv_igEMediatedPeniAllergy",
                            "translations": [
                                {
                                    "language": "NL",
                                    "value": "IgE gemedieerde penicilline allergie"
                                },
                                {
                                    "language": "FR",
                                    "value": "Allergie à la pénicilline IgE médiée"
                                }
                            ]
                        },
                        "value": "false"
                    }
                ]
            },
            {
                "identifier": {
                    "id": "ddc8d7cf-9a8e-406e-aaea-dfc83dfbdb16",
                    "system": "PSS",
                    "code": "sp_isSeverelyIll_ast",
                    "translations": [
                        {
                            "language": "NL",
                            "value": "Ernstig ziek"
                        },
                        {
                            "language": "FR",
                            "value": "Gravement malade"
                        }
                    ]
                },
                "value": "true"
            }
        ]
    },
    "justification": {
        "decisions": [
            {
                "inputs": [
                    {
                        "name": "sp_alertSignals_astOverride",
                        "value": "null"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "sp_alertSignals_ast",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "sp_isSeverelyIll_astOverride",
                        "value": "true"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"true\""
                        }
                    ],
                    "conclusion": {
                        "name": "sp_isSeverelyIll_ast",
                        "value": "true"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_compromisedImmuneSystemOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_compromisedImmuneSystemAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_compromisedImmuneSystem",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_oncologyPatientOverride",
                        "value": "true"
                    },
                    {
                        "name": "pv_oncologyPatientAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"true\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_oncologyPatient",
                        "value": "true"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_acuteJointRheumatism_astOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_AcuteJointRheumatism_astAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_AcuteJointRheumatism_ast",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_recentProthesticSurg_astOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_recentProthesticSurg_astAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_recentProthesticSurg_ast",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_heartValveDisease_astOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_heartValveDisease_astAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_heartValveDisease_ast",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "sp_riskPatient_astOverride",
                        "value": "null"
                    },
                    {
                        "name": "pv_compromisedImmuneSystem",
                        "value": "false"
                    },
                    {
                        "name": "pv_oncologyPatient",
                        "value": "true"
                    },
                    {
                        "name": "pv_AcuteJointRheumatism_ast",
                        "value": "false"
                    },
                    {
                        "name": "pv_recentProthesticSurg_ast",
                        "value": "false"
                    },
                    {
                        "name": "pv_heartValveDisease_ast",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "any"
                        },
                        {
                            "value": "any"
                        },
                        {
                            "value": "true"
                        },
                        {
                            "value": "any"
                        },
                        {
                            "value": "any"
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "sp_riskPatient_ast",
                        "value": "true"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_nonIgEMediatedPeniAllergyOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_nonIgEMediatedPeniAllergyAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_nonIgEMediatedPeniAllergy",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "pv_igEMediatedPeniAllergyOverride",
                        "value": "false"
                    },
                    {
                        "name": "pv_igEMediatedPeniAllergyAuthorizedCodes",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "\"false\""
                        },
                        {
                            "value": "any"
                        }
                    ],
                    "conclusion": {
                        "name": "pv_igEMediatedPeniAllergy",
                        "value": "false"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "sp_exc_penicillinAllergyOverride",
                        "value": "null"
                    },
                    {
                        "name": "pv_igEMediatedPeniAllergy",
                        "value": "false"
                    },
                    {
                        "name": "pv_nonIgEMediatedPeniAllergy",
                        "value": "false"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "any"
                        },
                        {
                            "value": "false"
                        },
                        {
                            "value": "false"
                        }
                    ],
                    "conclusion": {
                        "name": "sp_exc_penicillinAllergy",
                        "value": "none"
                    }
                }
            },
            {
                "inputs": [
                    {
                        "name": "sp_isSeverelyIll_ast",
                        "value": "true"
                    },
                    {
                        "name": "sp_alertSignals_ast",
                        "value": "false"
                    },
                    {
                        "name": "sp_riskPatient_ast",
                        "value": "true"
                    },
                    {
                        "name": "sp_exc_penicillinAllergy",
                        "value": "none"
                    }
                ],
                "matchingRule": {
                    "conditions": [
                        {
                            "value": "true"
                        },
                        {
                            "value": "false"
                        },
                        {
                            "value": "true"
                        },
                        {
                            "value": "\"none\""
                        }
                    ],
                    "conclusion": {
                        "name": "recommendation",
                        "value": "AB16"
                    }
                }
            }
        ]
    },
    "supportOptions": [
        {
            "id": "3cc61b88-c193-4d78-bd6d-a7369f4a1859",
            "score": 3,
            "instruction": {
                "id": "ce25eb35-2fa0-437b-9fdf-82009d297446",
                "system": "PSS_INSTRUCTION",
                "code": "Phénéticilline",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Phénéticilline"
                    },
                    {
                        "language": "NL",
                        "value": "Feneticilline"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "44b501ba-ac76-40a1-888a-93bd11b13c99",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "79c84dfdca185e69c1cb3815c53f0d06",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Adultes et enfants > 10 ans : 1.500 mg par jour en 3 prises. Enfant 2-10 ans : 750 mg par jour en 3 prises. Enfant < 2 ans : 375 mg par jour en 3 prises."
                    },
                    {
                        "language": "NL",
                        "value": "Volwassenen en kinderen > 10 jaar: 1.500 mg per dag in 3 giften. Kind 2-10 jaar: 750 mg per dag in 3 giften. Kind < 2 jaar: 375 mg per dag in 3 giften."
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "85f8e344-3d6a-4257-8415-a202076e45d9",
            "score": 3,
            "instruction": {
                "id": "d029e313-30a5-4f10-a1b4-1e3a3ada763a",
                "system": "PSS_INSTRUCTION",
                "code": "Céfadroxil_ou_Céfalexine",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Céfadroxil ou Céfalexine"
                    },
                    {
                        "language": "NL",
                        "value": "Cefadroxil of Cefalexine"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "258d70fd-4a85-4e98-a50d-0cce8710818e",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "e36f1a759d5cbec24add1d7c11e2352b",
                "translations": [
                    {
                        "language": "NL",
                        "value": "Eerste keuze alternatief:\n<ul><li>Cefadroxil:\n<ul><li>Kind: 30 mg/kg per dag in 2 giften gedurende 7 dagen. (max 2g per dag)</li><li>Volwassene: 2 g per dag in 2 giften gedurende 7 dagen. </li></ul>\nCefalexine: <ul><li>Volwassene: 2 g per dag in 2 giften gedurende 7 dagen.</li></ul>"
                    },
                    {
                        "language": "FR",
                        "value": "Alternative de premier choix :\n<ul><li>Céfadroxil :\n<ul><li>Enfant : 30 mg/kg par jour en 2 prises pendant 7 jours. (max 2g par jour)</li>\n<li>Adulte : 2 g par jour en 2 prises pendant 7 jours.</li></ul>\nCéfalexine :\n<ul><li>Adulte : 2 g par jour en 2 prises pendant 7 jours.</li></ul>"
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "1e4ad4d3-849d-4a54-9a66-2369833d069d",
            "score": 3,
            "instruction": {
                "id": "ffe6c1f6-7dc1-4d4b-8d3b-9bd4356668cd",
                "system": "PSS_INSTRUCTION",
                "code": "Amoxicilline",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Amoxicilline"
                    },
                    {
                        "language": "NL",
                        "value": "Amoxicilline"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "f7214270-c8b4-4eba-9ab2-33485e02fc48",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "61345176f5beef3d6644b96d9da11ce3",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Alternative de deuxième choix : Enfant : 75-100 mg/kg par jour en 3 prises pendant 5 jours. (max 2g par jour)<br/>\nAdulte : 3 g par jour en 3 prises pendant 5 jours."
                    },
                    {
                        "language": "NL",
                        "value": "Tweede keuze alternatief: Kind: 75-100 mg/kg per dag in 3 giften gedurende 5 dagen. (max 3g per dag)<br/>\nVolwassene: 3 g per dag in 3 giften gedurende 5 dagen."
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "3a06eb5e-8b9d-40ea-9371-fa17bbb1df5a",
            "score": 1,
            "instruction": {
                "id": "f9b7276a-84a0-490f-a94e-391d48fa6c5c",
                "system": "PSS_INSTRUCTION",
                "code": "Amoxicilline-acide_clavulanique",
                "translations": [
                    {
                        "language": "NL",
                        "value": "Amoxicilline-clavulaanzuur"
                    },
                    {
                        "language": "FR",
                        "value": "Amoxicilline-acide clavulanique"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "6267ae2f-87e2-45d2-82c7-d41c6f1d45b5",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "9b3d787b4b68fa26946e9c6f368bb1fe",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Non indiqué"
                    },
                    {
                        "language": "NL",
                        "value": "Niet aangewezen"
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "61b5b491-c11d-4eb2-99e2-e94170d7c180",
            "score": 1,
            "instruction": {
                "id": "815e2595-ae4b-48cd-88b3-85ff4104c09b",
                "system": "PSS_INSTRUCTION",
                "code": "Quinolones",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Quinolones"
                    },
                    {
                        "language": "NL",
                        "value": "Chinolonen"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "fa104525-6b9f-47c5-8a2e-aa8fe3479b61",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "3a68f2e60665333ea6200f111662cd7e",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Non indiqué"
                    },
                    {
                        "language": "NL",
                        "value": "Niet aangewezen"
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "99223fca-785f-4f92-9d73-85a88064bb73",
            "score": 1,
            "instruction": {
                "id": "f3cce1c0-05aa-445a-b64c-f70e7d051d68",
                "system": "PSS_INSTRUCTION",
                "code": "Macrolides",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Macrolides"
                    },
                    {
                        "language": "NL",
                        "value": "Macroliden"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "8e259b03-1c95-4c50-bef5-9aa64792be5f",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "ccde53efa8450b70c24a1b52d988dcb2",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Non indiqué"
                    },
                    {
                        "language": "NL",
                        "value": "Niet aangewezen"
                    }
                ]
            },
            "supportOptionMetadata": {}
        },
        {
            "id": "c9239bc4-ad90-4d6b-a847-b01f3032b354",
            "score": 1,
            "instruction": {
                "id": "2ac26882-3fc0-4e02-89d4-31cdfb06b0d3",
                "system": "PSS_INSTRUCTION",
                "code": "Tétracyclines",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Tétracyclines"
                    },
                    {
                        "language": "NL",
                        "value": "Tetracyclinen"
                    }
                ]
            },
            "evidenceSummary": {
                "id": "60d5f446-3a27-416b-88f7-4bf3fde29e22",
                "system": "PSS_EVIDENCE_SUMMARY",
                "code": "3f1d9211e52328c74ed68bcb3de27a50",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Non indiqué"
                    },
                    {
                        "language": "NL",
                        "value": "Niet aangewezen"
                    }
                ]
            },
            "supportOptionMetadata": {}
        }
    ],
    "externalLinks": [
        {
            "id": "684f9180-afcb-4be0-ab38-6641476f2fde",
            "codifiedValueLinks": {
                "id": "324a6fee-76b5-447b-b5d2-16b132804daa",
                "system": "PSS_BABCOC_LINK",
                "code": "LINK4",
                "translations": [
                    {
                        "language": "FR",
                        "value": "https://www.cbip.be/fr/chapters/12?frag=8000036"
                    },
                    {
                        "language": "NL",
                        "value": "https://www.bcfi.be/nl/chapters/12?frag=8000036"
                    }
                ]
            },
            "codifiedValueLabels": {
                "id": "b712b9cb-1c55-4fcd-884d-bdfbeb4e83d6",
                "system": "PSS_BABCOC_LINK_LABEL",
                "code": "LINK4",
                "translations": [
                    {
                        "language": "FR",
                        "value": "Plus de détails sur le site CBIP"
                    },
                    {
                        "language": "NL",
                        "value": "Meer details op de BCFI site"
                    }
                ]
            }
        }
    ],
    "disclaimer": [
        {
            "language": "FR",
            "value": "Les recommandations sont basées sur le guide belge de traitement anti-infectieux en pratique ambulatoire, publié par BAPCOC et ne peuvent donc être utilisées que pour ce domaine d'application et des domaines d'application similaires. Les recommandations sont uniquement destinées à aider à la prescription et ne remplacent pas l’expertise médicale du prescripteur."
        },
        {
            "language": "NL",
            "value": "De aanbevelingen zijn gebaseerd op de Belgische gids voor anti-infectieuze behandeling in de ambulante praktijk, uitgegeven door BAPCOC en kunnen dus enkel gebruikt worden voor dit en gelijkaardige toepassingsgebieden. De aanbevelingen dienen slechts ter ondersteuning bij het voorschrijven en zijn geen vervanging van de medische expertise van de voorschrijver."
        }
    ]
}
