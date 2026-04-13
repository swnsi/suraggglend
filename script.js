viewer = pannellum.viewer('panorama', {
    "type": "equirectangular",
    "autoLoad": true,
    "showZoomCtrl": true,
    "showFullscreenCtrl": true,
    "firstScene": "scene-1",
    "sceneFadeDuration": 1000,
    "hfov": 200,
    "showControls": false,
    "scenes": {
        "scene-1": {
            "type": "equirectangular",
            "panorama": "scene-1.jpg",
            "pitch": -0,
            "yaw": -178,
            "hotSpots": [
                {
                    "pitch": 0,
                    "yaw": 179,
                    "type": "scene",
                    "text": "Переход на улицу Витебскую",
                    "sceneId": "scene-2"
                },
            ]
        },
        "scene-2": {
            "type": "equirectangular",
            "panorama": "scene-2.jpg",
            "pitch": -0,
            "yaw": -162,
            "hotSpots": [{
                "pitch": 3,
                "yaw": -163,
                "type": "scene",
                "text": "Переход на улицу Льнозаводскую",
                "sceneId": "scene-3"
            }, {
                "pitch": -3,
                "yaw": 19,
                "type": "scene",
                "text": "Переход на улицу Витебскую",
                "sceneId": "scene-1"
            }]
        },
        "scene-3": {
            "type": "equirectangular",
            "panorama": "scene-3.jpg",
            "pitch": -18,
            "yaw": -159,
            "hotSpots": [
                {
                    "pitch": 6,
                    "yaw": 101,
                    "type": "info",
                    "text": "Бригитпольское лесничество",
                },
                {
                    "pitch": 4,
                    "yaw": -58,
                    "type": "info",
                    "text": "Храм святых апостолов Петра и Павла",
                }, {
                    "pitch": 4,
                    "yaw": 14,
                    "type": "scene",
                    "text": "Переход на улицу Витебскую",
                    "sceneId": "scene-2"
                }, {
                    "pitch": 1,
                    "yaw": 134,
                    "type": "scene",
                    "text": "Переход на паромную переправу",
                    "sceneId": "scene-4"
                }, {
                    "pitch": -1,
                    "yaw": -160,
                    "type": "scene",
                    "text": "Переход на памятник сожженным деревням",
                    "sceneId": "scene-5"
                }]
        },
        "scene-4": {
            "type": "equirectangular",
            "panorama": "scene-4.jpg",
            "pitch": -18,
            "yaw": -159,
            "hotSpots": [{
                "pitch": -5,
                "yaw": -145,
                "type": "info",
                "text": "Паромная переправа",
            }, {
                "pitch": -1,
                "yaw": -62,
                "type": "scene",
                "text": "Переход на улицу Льнозаводскую",
                "sceneId": "scene-3"
            }]
        },
        "scene-5": {
            "type": "equirectangular",
            "panorama": "scene-5.jpg",
            "pitch": -4,
            "yaw": -152,
            "hotSpots": [{
                "pitch": 1,
                "yaw": -87,
                "type": "info",
                "text": "Памятник сожженным деревням",
            }, {
                "pitch": 0,
                "yaw": -91,
                "type": "scene",
                "text": "Переход на памятник сожженным деревням",
                "sceneId": "scene-6"
            },
            {
                "pitch": 2,
                "yaw": 18,
                "type": "scene",
                "text": "Переход на улицу Льнозаводскую",
                "sceneId": "scene-3"
            }, {
                "pitch": 4,
                "yaw": -156,
                "type": "scene",
                "text": "Переход на мост",
                "sceneId": "scene-7"
            }]
        },
        "scene-6": {
            "type": "equirectangular",
            "panorama": "scene-6.jpg",
            "pitch": -9,
            "yaw": 16,
            "hotSpots": [{
                "pitch": -3,
                "yaw": -163,
                "type": "scene",
                "text": "Переход на улицу Льнозаводскую",
                "sceneId": "scene-5"
            }]
        },
        "scene-7": {
            "type": "equirectangular",
            "panorama": "scene-7.jpg",
            "pitch": -4,
            "yaw": -152,
            "hotSpots": [{
                "pitch": 2,
                "yaw": -158,
                "type": "scene",
                "text": "Переход на Мост",
                "sceneId": "scene-20"
            }]
        },
        "scene-8": {
            "type": "equirectangular",
            "panorama": "scene-8.jpg",
            "pitch": -2,
            "yaw": 22,
            "hotSpots": [{
                "pitch": 4,
                "yaw": -153,
                "type": "scene",
                "text": "Переход на Мост",
                "sceneId": "scene-7"
            },
            {
                "pitch": 2,
                "yaw": 15,
                "type": "scene",
                "text": "Переход на Суражский сельский исполнительный комитет",
                "sceneId": "scene-9"
            }]
        },
        "scene-9": {
            "type": "equirectangular",
            "panorama": "scene-9.jpg",
            "pitch": -2,
            "yaw": 22,
            "hotSpots": [{
                "pitch": 4,
                "yaw": -153,
                "type": "scene",
                "text": "Переход на Мост",
                "sceneId": "scene-7"
            },
            {
                "pitch": 7,
                "yaw": 89,
                "type": "info",
                "text": "Суражский сельский исполнительный комитет",
            },
            {
                "pitch": 4,
                "yaw": 24,
                "type": "scene",
                "text": "Переход на Памятник воинам-освободителям",
                "sceneId": "scene-10"
            },]
        },
        "scene-10": {
            "type": "equirectangular",
            "panorama": "scene-10.jpg",
            "pitch": 1,
            "yaw": -86,
            "hotSpots": [{
                "pitch": -1,
                "yaw": -86,
                "type": "scene",
                "text": "Переход на Памятник воинам-освободителям",
                "sceneId": "scene-11"
            },
            {
                "pitch": 1,
                "yaw": -35,
                "type": "scene",
                "text": "Переход на Суражский лесхоз",
                "sceneId": "scene-17",

            },
            {
                "pitch": 0,
                "yaw": 179,
                "type": "scene",
                "text": "Переход на МЧС",
                "sceneId": "scene-12"

            }]
        },
        "scene-11": {
            "type": "equirectangular",
            "panorama": "scene-11.jpg",
            "pitch": 11,
            "yaw": 163,
            "hotSpots": [
                {
                    "pitch": -2,
                    "yaw": -12,
                    "type": "scene",
                    "text": "Переход на Памятник воинам-освободителям",
                    "sceneId": "scene-10"
                }]
        },
        "scene-12": {
            "type": "equirectangular",
            "panorama": "scene-12.jpg",
            "pitch": -1,
            "yaw": 123,
            "hotSpots": [{
                "pitch": -3,
                "yaw": 139,
                "type": "scene",
                "text": "Переход на мост",
                "sceneId": "scene-13"
            },]
        },
        "scene-13": {
            "type": "equirectangular",
            "panorama": "scene-13.jpg",
            "pitch": -7,
            "yaw": -110,
            "hotSpots": [{
                "pitch": -0,
                "yaw": -102,
                "type": "scene",
                "text": "Переход на МЧС",
                "sceneId": "scene-12"
            },
            {
                "pitch": -2,
                "yaw": -48,
                "type": "scene",
                "text": "Переход на памятник",
                "sceneId": "scene-14"
            },
            {
                "pitch": -2,
                "yaw": -120,
                "type": "scene",
                "text": "Переход на Школу",
                "sceneId": "scene-15"
            }]
        },
        "scene-14": {
            "type": "equirectangular",
            "panorama": "scene-14.jpg",
            "pitch": 4,
            "yaw": 8,
            "hotSpots": [{
                "pitch": -1,
                "yaw": 9,
                "type": "scene",
                "text": "Переход на мост",
                "sceneId": "scene-13"
            }, {
                "pitch": -4,
                "yaw": 65,
                "type": "scene",
                "text": "Переход на памятник",
                "sceneId": "scene-19"
            },
            ]
        },
        "scene-15": {
            "type": "equirectangular",
            "panorama": "scene-15.jpg",
            "pitch": 6,
            "yaw": 158,
            "hotSpots": [{
                "pitch": 6,
                "yaw": -174,
                "type": "info",
                "text": "Суражская средняя школа\n\n<a style='color: #89CFF0;' target='_blank' href='https://surag.vitebskroo.gov.by'>Интернет портал школы</a>",
            }, {
                "pitch": 3,
                "yaw": 95,
                "type": "scene",
                "text": "Переход на мост",
                "sceneId": "scene-13"
            }, {
                "pitch": 4,
                "yaw": 142,
                "type": "scene",
                "text": "Переход на памятник детям Шмырёва",
                "sceneId": "scene-16"
            }
            ]
        },
        "scene-16": {
            "type": "equirectangular",
            "panorama": "scene-16.jpg",
            "pitch": 5,
            "yaw": 0,
            "hotSpots": [{
                "pitch": -1,
                "yaw": -134,
                "type": "scene",
                "text": "Переход на мост",
                "sceneId": "scene-15"
            },
            ]
        },
        "scene-17": {
            "type": "equirectangular",
            "panorama": "scene-17.jpg",
            "pitch": 1,
            "yaw": -137,
            "hotSpots": [{
                "pitch": 1,
                "yaw": -137,
                "type": "info",
                "text": "Суражский лесхоз\n\n<a style='color: #89CFF0;' target='_blank' href='https://hozles.by/'>Интернет портал лесхоза</a>",
            }, {
                "pitch": -4,
                "yaw": 102,
                "type": "info",
                "text": "Магазин Престиж",
            }, {
                "pitch": -2,
                "yaw": 4,
                "type": "scene",
                "sceneId": "scene-18",
                "text": "Переход к почте",
            },
            ]
        },
        "scene-18": {
            "type": "equirectangular",
            "panorama": "scene-18.jpg",
            "pitch": 5,
            "yaw": -64,
            "hotSpots": [{
                "pitch": 0,
                "yaw": 29,
                "type": "scene",
                "sceneId": "scene-17",
                "text": "Переход к Суражскому лесхозу",
            }, {
                "pitch": 1,
                "yaw": -151,
                "type": "scene",
                "sceneId": "scene-12",
                "text": "Переход к Мосту",
            },
            ]
        },
        "scene-19": {
            "type": "equirectangular",
            "panorama": "scene-19.jpg",
            "pitch": -1,
            "yaw": 175,
            "hotSpots": [{
                "pitch": -0,
                "yaw": -107,
                "type": "scene",
                "sceneId": "scene-14",
                "text": "Переход на дорогу к памятнику",
            }
            ]
        },
        "scene-20": {
            "type": "equirectangular",
            "panorama": "scene-20.jpg",
            "pitch": 0,
            "yaw": -174,
            "hotSpots": [{
                "pitch": -0,
                "yaw": -171,
                "type": "scene",
                "text": "Переход на Мост",
                "sceneId": "scene-8"
            },
            {
                "pitch": -1,
                "yaw": 15,
                "type": "scene",
                "text": "Переход на Мост",
                "sceneId": "scene-7"
            }]
        }
    },
});

const container = document.getElementById('scrollContainer');
const btnLeft = document.getElementById('scrollLeft');
const btnRight = document.getElementById('scrollRight');
const elements = document.querySelectorAll('#scene-1, #scene-2, #scene-3, #scene-4, #scene-5,#scene-6, #scene-7, #scene-8, #scene-9, #scene-10, #scene-12,#scene-14,#scene-15,#scene-16,#scene-17,#scene-18');
const scrollAmount = 200;

elements.forEach(element => {

    element.addEventListener('click', () => {
        viewer.loadScene(element.id);
    });
});

btnLeft.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});
btnRight.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});