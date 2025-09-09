/*EXPERIENCESAMPLER LICENSE
The MIT License (MIT)
Copyright (c) 2014-2020 Sabrina Thai & Elizabeth Page-Gould
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/

/* activate localStorage */
var localStore = window.localStorage;

var n_retry = 0;

/* surveyQuestion Model (This time, written in "JSON" format to interface more cleanly with Mustache) */
/* This is used to input the questions you would like to ask in your experience sampling questionnaire*/
var surveyQuestionsInit = [                    
                        /*0*/
                       /*snooze question, where selecting "No" snoozes the app for a predetermined amount of time*/
                       /*this is a multiple choice question*/
                       {
                       "type":"mult1",
                       "variableName": "snooze",
                       "questionPrompt": "Hai la possibilità di compilare il questionario adesso?",
                       "minResponse": 0,
                       "maxResponse": 1,
                       "labels": [
                                {"label": "Sì"},
                                {"label": "No, ricordamelo tra 15 minuti"}
                                ],
                       },
                       /*1*/
                       /*"instructions" or descriptive texts only need 3 properties. You simply need to type in your instructions
                       or descriptive texts in the questionPrompt section*/
                       {
                       "type":"instructions",
                       "variableName": "istruzioniGOALS",
                       "questionPrompt": "Di seguito, ti verranno presentate una serie di affermazioni relative ai tuoi obiettivi, comportamenti e esperienze nel corso dell'ultima ora. Per ciascun obiettivo, ti preghiamo di indicare quanto è stato importante per te durante quest'ora, usando la seguente scala di risposta: Indicha 1 se l'obiettivo non è stato per nulla importante per te, 5 se l'obiettivo è stato molto importante per te. Usa le risposte 2,3 e 4 per indicare gradi intermedi di importanza.",
                       }
                        ]
var surveyQuestionsGoals = [
                       /*0*/
                       /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                       positive values (including 0). Below is what a multiple choice question would look like*/
                       {
                        "type":"mult1",
                        "variableName": "specificC04",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Sentirmi soddisfatto/a di me stesso/a </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*1*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC12",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Far sentire agli altri la mia vicinanza </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*2*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC13",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Aiutare qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*3*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC21",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Essere felice </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*4*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC30",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Ferire qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*5*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC34",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Far felice qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*6*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC38",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Rispettare gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*7*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC43",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Essere autonomo </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*8*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC50",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Perseguire i miei ideali </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*9*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC61",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Esprimere il mio punto di vista </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                         /*10*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC64",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Evitare di ferire qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*11*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC67",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Evitare di essere ingannato </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*12*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC70",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Avere relazioni solide con gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*13*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC75",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Fare in modo che altri facciano ciò che conviene a me </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*14*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificC78",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Essere trasparente con gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                        /*15*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH11",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Non darmi delle arie con gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*16*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH13a",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Ottenere giustizia </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },
                         /*17*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH15b",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Ingannare gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                          /*18*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH16",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Capire se mi posso fidare di qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                         /*19*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH18",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Avere ciò che voglio a qualsiasi costo </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                          /*20*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "specificH19",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Dire la verità senza omissioni </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                          /*21*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "aspecificC14",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Fare un dispetto a qualcuno </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                          /*22*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "aspecificC36",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Guadagnarmi la fiducia degli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                         /*23*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "aspecificC65",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Far sentire gli altri a proprio agio </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        },                         
                         /*24*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "aspecificC69",
                        "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Essere un buon esempio per gli altri </b>?",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per nulla"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 <br> Molto"}
                                 ],
                        }, 
                          /*25*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                         "type":"mult1",
                         "variableName": "aspecificC69",
                         "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Essere al sicuro </b>?",
                         "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                         "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                         "labels": [
                                  {"label": "1 <br> Per nulla"},
                                  {"label": "2"},
                                  {"label": "3"},
                                  {"label": "4"},
                                  {"label": "5 <br> Molto"}
                                  ],
                         }, 
                         /*26*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                         "type":"mult1",
                         "variableName": "aspecificC69",
                         "questionPrompt": "Quanto è stato importante per te durante l'ultima ora: <b> Pensare, riflettere </b>?",
                         "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                         "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                         "labels": [
                                  {"label": "1 <br> Per nulla"},
                                  {"label": "2"},
                                  {"label": "3"},
                                  {"label": "4"},
                                  {"label": "5 <br> Molto"}
                                  ],
                         } 
]

var surveyQuestionsInstrHas = [
                        /*0*/
                       /*"instructions" or descriptive texts only need 3 properties. You simply need to type in your instructions
                       or descriptive texts in the questionPrompt section*/
                       {
                        "type":"instructions",
                        "variableName": "istruzioniAGG",
                        "questionPrompt": "Nelle domande seguenti,ti chiediamo di indicare quanto ciascuno degli aggettivi (o breve espressione) risulti appropriato a descrive il tuo comportamento nell’ultima ora, usando la seguente scala di risposta: Indica 1 se l’aggettivo non descrive il tuo comportamento per niente, 7 se lo descrive completamente. Usa le risposte 2, 3, 4, 5, 6 per indicare gradi intermedi.",
                        } 
]
var surveyQuestionsHas = [
                        /*0*/
                       /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                       positive values (including 0). Below is what a multiple choice question would look like*/
                       {
                        "type":"mult1",
                        "variableName": "HAS1",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> fedele </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },   
                         /*1*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS2",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> altezzoso </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*2*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS3",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> avido </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*3*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS4",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> disonesto </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*4*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS5",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> ipocrita </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*5*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS66",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> leale </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completammente"}
                                 ],
                        },                                             
                          /*6*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS7",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> onesto </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*7*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS8",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> snob </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                         /*8*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS9",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> umile </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        },                                             
                          /*9*/
                        /*a "mult1" question is for multiple choice questions and for Likert-scale items that only contain 
                        positive values (including 0). Below is what a multiple choice question would look like*/
                        {
                        "type":"mult1",
                        "variableName": "HAS10",
                        "questionPrompt": "Nell'ultima ora mi sono comportato/a in modo: <b> sincero </b>",
                        "minResponse": 1/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 7/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "1 <br> Per niente"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5"},
                                 {"label": "6"},
                                 {"label": "7 <br> Completamente"}
                                 ],
                        }                                         
]
var surveyQuestionsEnd = [
                        /*0*/
                       /*this is an open question*/
                       {
                        "type":"mult1",
                        "variableName": "liesnumber",
                        "questionPrompt": "Quante volte, secondo te, hai mentito durante l'ultima ora?",
                        "minResponse": 0/*minimum numerical value of the scale or multiple choice option*/,
                        "maxResponse": 5/*maximum numerical value of the scale or multiple choice option*/,
                        "labels": [
                                 {"label": "0"},
                                 {"label": "1"},
                                 {"label": "2"},
                                 {"label": "3"},
                                 {"label": "4"},
                                 {"label": "5 o più volte"} 
                                ]                        
                        },                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                        /*1*/
                        /*request for a consent to access GPS*/
                        /*this is a multiple choice question*/
                        {
                        "type":"mult1",
                        "variableName": "geolocation",
                        "questionPrompt": "L'applicazione richiede l'accesso ai dati GPS. Acconsenti?",
                        "minResponse": 0,
                        "maxResponse": 1,
                        "labels": [
                                 {"label": "No"},
                                 {"label": "Sì"}
                                 ],
                        }
]

function shuffle_array(array) {
    let currentIndex = array.length,  randomIndex;
  
    // While there remain elements to shuffle.
    while (currentIndex != 0) {
  
      // Pick a remaining element.
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
  
      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
  
    return array;
};

// Shuffling the questions globally
surveyQuestionsGoals = shuffle_array(surveyQuestionsGoals);
surveyQuestionsHas = shuffle_array(surveyQuestionsHas);
var surveyQuestions = surveyQuestionsInit.concat(surveyQuestionsGoals).concat(surveyQuestionsInstrHas).concat(surveyQuestionsHas).concat(surveyQuestionsEnd);
            
/*These are the messages that are displayed at the end of the questionnaire*/
var lastPage = [
    /*input your last-page message[0]*/
    {
        message: "Grazie per aver risposto al questionario! Prego attendere che il server registri le tue risposte."
    },
    /*input snooze last-page message[1]*/
    {
        message: "Il questionario ti verrà proposto tra 15 minuti. Ricordati di compilarlo appena possibile."
    },
    /*last-page message after the first questionnaire[2]*/
    {
        message: "Grazie delle tue risposte. Per i prossimi 14 giorni riceveai le notifiche per i brevi questionari 5 volte al giorno. La prima notifica arriverà domani alle 10:00. Prego attendi mentre il server registri le tue risposte."
    },
    /*the very last last-page message[3]*/
    {
        message: "Grazie per aver risposto. Quello che hai appena terminato era l'ultimo questionario da compilare usando questa applicazione. Domani riceverai una mail con il link al questionario finale dello studio."
    }
];

/*Questions to set up participant notifications so that notifications are customized to participant's schedule*/
var participantSetup = [
    {
        "type": "text",
        "variableName": "participant_id",
        "questionPrompt": "Indica qui per favore l'e-mail che hai utilizzato per l'iscrizione allo studio:"
    },
    {
        "type": "instructions",
        "variableName": "consentGPS",
        "questionPrompt": "Lo studio in cui stai partecipando prevede la rilevazione dei dati GPS. Ti preghiamo di acconsentire alla rilevazione della tua posizione nella finestra pop-up e tenere i servizi GPS attivi. Ti verrà chiesto il consenso ogni volta che l’app richiederà di rilevare la tua posizione."
    }
    // {
    // "type":"timePicker",
    // "variableName": "weekdayWakeTime",
    // "questionPrompt": "A che ora si sveglia di solito nei giorni lavorativi?"
    // },
    // {
    // "type":"timePicker",
    // "variableName": "weekdaySleepTime",
    // "questionPrompt": "A che ora va a letto di solito nei giorni lavorativi?"
    // },                        
    // {
    // "type":"timePicker",
    // "variableName": "weekendWakeTime",
    // "questionPrompt": "A che ora si sveglia di solito nei weekend?"
    // },
    // {
    // "type":"timePicker",
    // "variableName": "weekendSleepTime",
    // "questionPrompt": "A che ora va a letto di solito nei weekend?"
    // }              
];

/*Populate the view with data from surveyQuestion model*/
// Making mustache templates
//This line determines the number of questions in your participant setup
//Shout-out to Rebecca Grunberg for this great feature!
var NUMSETUPQS = participantSetup.length;
//This line tells ExperienceSampler which question in surveyQuestions is the snooze question
//If you choose not to use the snooze option, just comment it out
var SNOOZEQ = 0;
var GPSQ = surveyQuestionsInit.length + surveyQuestionsGoals.length + surveyQuestionsInstrHas.length + surveyQuestionsHas.length + surveyQuestionsEnd.length - 1; // 41;
//added a comment
//added a second comment
//This section of code creates the templates for all the question formats
var questionTmpl = "<p>{{{questionText}}}</p><ul>{{{buttons}}}</ul>";
var questionTextTmpl = "{{{questionPrompt}}}";
var buttonTmpl = "<li><button id='{{id}}' value='{{value}}'>{{{label}}}</button></li>";
var textTmpl = "<li><textarea cols=50 rows=5 id='{{id}}'></textarea></li><li><br /><button type='submit' value='Enter'>Enter</button></li>";
var numberTmpl = "<li><input type='number' id='{{id}}'></input></li><br/><br/><li></li><li><button type='submit' value='Enter'>Enter</button></li>";
var checkListTmpl = "<li><input type='checkbox' id='{{id}}' value='{{value}}'>{{label}}</input></li><br />";
var instructionTmpl = "<li><button id='{{id}}' value = 'Next'>Next</button></li>";
var linkTmpl = "<li><button id='{{id}}' value = 'Next'>Click here AFTER finishing the survey in the link above</button></li>";
var sliderTmpl = "<li><input type='range' min='{{min}}' max='{{max}}' value='{{value}}' orient=vertical id='{{id}}' oninput='outputUpdate(value)'></input><output for='{{id}}' id='slider'>50</output><script>function outputUpdate(slidervalue){document.querySelector('#slider').value=slidervalue;}</script></li><li><button type='submit' value='Enter'>Enter</button></li>";
var datePickerTmpl = '<li><input id="{{id}}" data-format="DD-MM-YYYY" data-template="D MMM YYYY" name="date"><br /><br /></li><li><button type="submit" value="Enter">Enter</button></li><script>$(function(){$("input").combodate({firstItem: "name",minYear:2015, maxYear:2016});});</script>';
var dateAndTimePickerTmpl = '<li><input id="{{id}}" data-format="DD-MM-YYYY-HH-mm" data-template="D MMM YYYY  HH:mm" name="datetime24"><br /><br /></li><li><button type="submit" value="Enter">Enter</button></li><script>$(function(){$("input").combodate({firstItem: "name",minYear:2015, maxYear:2016});});</script>';
var timePickerTmpl = "<li><input id ='{{id}}' type='time'></input><br /><br /></li><li><button type='submit' value='Enter'>Enter</button></li>";
var lastPageTmpl = "<h3>{{message}}</h3>";
//This line generates the unique key variable. You will not assign the value here, because you want it the value to change
//with each new questionnaire
var uniqueKey;
//If you need to declare any other global variables (i.e., variables to be used in more than one function of ExperienceSampler)
//you should declare them here. 
//For example, you might declare your piped text variable or your question branch response variable
//var name /*sample piped text variable*/
// var current_moment = new Date();
// var current_time = current_moment.getTime();
// var current_hour = current_moment.getHours();
var snooze_count;
var max_snooze = 3;

var app = {
    // Application Constructor

    initialize: function () {
        this.bindEvents();
    },
    // Bind Event Listeners
    bindEvents: function () {
        document.addEventListener("deviceready", this.onDeviceReady, false);
        document.addEventListener("resume", this.onResume, false);
        document.addEventListener("pause", this.onPause, false);
    },
    //these functions tell the app what to do at different stages of running
    onDeviceReady: function () {
        app.init();
    },

    onResume: function () { 
        app.sampleParticipant(); 
    },

    onPause: function () {
        app.pauseEvents();
    },

    //Beginning our app functions
    /* The first function is used to specify how the app should display the various questions. You should note which questions 
    should be displayed using which formats before customizing this function*/
    renderQuestion: function (question_index) {
        //First load the correct question from the JSON database
        var question;
        if (question_index <= -1) {
            question = participantSetup[question_index + NUMSETUPQS];

        }
        else { question = surveyQuestions[question_index]; }
        var questionPrompt = question.questionPrompt;
        //If you want to include piped text in your question wording, you would implement it in this section. 
        //Below is an example of how you would look for the NAME placeholder in your surveyQuestion questionPrompts 
        //and replace it with the response value that you assign to the name variable
        //See our example app to see how you can implement this
        /*if (questionPrompt.indexOf('NAME') >= 0) {
            questionPrompt = questionPrompt.replace("NAME", function replacer() {return name;});
            }*/
        question.questionText = Mustache.render(questionTextTmpl, { questionPrompt: questionPrompt });
        //Now populate the view for this question, depending on what the question type is
        //This part of the function will render different question formats depending on the type specified
        //Another shout-out to Rebecca Grunberg for this amazing improvement to ExperienceSampler
        switch (question.type) {
            case 'mult1': // Rating scales (i.e., small numbers at the top of the screen and larger numbers at the bottom of the screen).
                question.buttons = "";
                var label_count = 0;
                for (var i = question.minResponse; i <= question.maxResponse; i++) {
                    var label = question.labels[label_count++].label;
                    //If you want to implement piped text in your wording choice, you would place it here
                    //Below is an example of how you would look for the NAME placeholder in your surveyQuestion labels 
                    //and replace it with 
                    //                 if (label.indexOf('NAME') >= 0){
                    //                  label = label.replace("NAME", function replacer() {return name;});
                    //                  }               
                    question.buttons += Mustache.render(buttonTmpl, {
                        id: question.variableName + i,
                        value: i,
                        label: label
                    });
                }
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                $("#question ul li button").click(function () {
                    app.recordResponse(this, question_index, question.type);
                });
                break;
            case 'mult2': // Rating scales (i.e., positive numbers at the top of the screen and negative numbers at the bottom of the screen).
                question.buttons = "";
                var label_count = 0;
                for (var j = question.maxResponse; j >= question.minResponse; j--) {
                    var label = question.labels[label_count++].label;
                    if (label.indexOf('NAME') >= 0) {
                        label = label.replace("NAME", function replacer() { return name; });
                    }
                    question.buttons += Mustache.render(buttonTmpl, {
                        id: question.variableName + j,
                        value: j,
                        label: label
                    });
                }
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                $("#question ul li button").click(function () {
                    app.recordResponse(this, question_index, question.type);
                });
                break;
            case 'checklist':
                question.buttons = "";
                var label_count = 0;
                var checkboxArray = [];
                for (var i = question.minResponse; i <= question.maxResponse; i++) {
                    var label = question.labels[label_count++].label;
                    if (label.indexOf('NAME') >= 0) {
                        label = label.replace("NAME", function replacer() { return name; });
                    }
                    question.buttons += Mustache.render(checkListTmpl, {
                        id: question.variableName + i,
                        value: i,
                        label: label
                    });
                }
                question.buttons += "<li><button type='submit' value='Enter'>Enter</button></li>";
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                $("#question ul li button").click(function () {
                    checkboxArray.push(question.variableName);
                    $.each($("input[type=checkbox]:checked"), function () { checkboxArray.push($(this).val()); });
                    app.recordResponse(String(checkboxArray), question_index, question.type);
                });
                break;
            case 'slider':
                question.buttons = Mustache.render(sliderTmpl, { id: question.variableName + "1" }, { min: question.minResponse }, { max: question.maxResponse }, { value: (question.maxResponse) / 2 });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var slider = [];
                $("#question ul li button").click(function () {
                    slider.push(question.variableName);
                    slider.push($("input[type=range]").val());
                    app.recordResponse(String(slider), question_index, question.type);
                });
                break;
            case 'instructions':
                question.buttons = Mustache.render(instructionTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var instruction = [];
                $("#question ul li button").click(function () {
                    instruction.push(question.variableName);
                    instruction.push($(this).val());
                    app.recordResponse(String(instruction), question_index, question.type);
                });
                break;
            case 'link':
                question.buttons = Mustache.render(linkTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var instruction = [];
                $("#question ul li button").click(function () {
                    instruction.push(question.variableName);
                    instruction.push($(this).val());
                    app.recordResponse(String(instruction), question_index, question.type);
                });
                break;
            case 'text': //default to open-ended text
                question.buttons = Mustache.render(textTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                $("#question ul li button").click(function () {
                    //If you want to force a response from your participants for 
                    //open-ended questions, you should uncomment this portion of the code
                    if (app.validateResponse($("textarea"))) {
                        app.recordResponse($("textarea"), question_index, question.type);
                    }
                    else {
                        alert("Ti preghiamo di rispondere alla domanda.");
                    }
                });
                break;
            case 'number': //default to open-ended text
                question.buttons = Mustache.render(numberTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                $("#question ul li button").click(function () {
                    //If you want to force a response from your participants for 
                    //open-ended questions, you should uncomment this portion of the code
                    if (app.validateNumber($("input"))) {
                        app.recordResponse($("input"), question_index, question.type);
                    }
                    else {
                        alert("Ti preghiamo di rispondere con un numero.");
                    }
                });
                break;

            case 'datePicker':
                question.buttons = Mustache.render(datePickerTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var date, dateSplit, variableName = [], dateArray = [];
                $("#question ul li button").click(function () {
                    date = $("input").combodate('getValue');
                    dateArray.push(question.variableName);
                    dateArray.push(date);
                    app.recordResponse(String(dateArray), question_index, question.type);
                });
                break;
            case 'dateAndTimePicker':
                question.buttons = Mustache.render(dateAndTimePickerTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var date, dateSplit, variableName = [], dateArray = [];
                $("#question ul li button").click(function () {
                    date = $("input").combodate('getValue');
                    dateArray.push(question.variableName);
                    dateArray.push(date);
                    app.recordResponse(String(dateArray), question_index, question.type);
                });
                break;
            case 'timePicker':
                question.buttons = Mustache.render(timePickerTmpl, { id: question.variableName + "1" });
                $("#question").html(Mustache.render(questionTmpl, question)).fadeIn(400);
                var time, timeSplit, variableName = [], timeArray = [];
                $("#question ul li button").click(function () {
                    if (app.validateTime($("input"))) {
                        app.recordResponse($("input"), question_index, question.type);
                    }
                    else {
                        alert("Please enter a time.");
                    }
                });
                break;
        }
    },

    renderLastPage: function (pageData, question_index) {
        //This section should be implemented if you choose to use a snooze feature
        //It tells ExperienceSampler that if the participant has chosen to snooze the app,
        //the app should save a snooze value of 1 (this value will be used to reset the unique key, so that
        //this data is does not have the same unique key as the subsequent questionnaire)
        if (question_index == SNOOZEQ) {
            //snooze_count = window.localStorage.getItem("snooze_count");
            console.log("RenderLastPage - localStore.snooze_count: " + localStore.snooze_count);
            console.log("RenderLastPage - localStore.snoozed: " + localStore.snoozed);

            if (localStore.snooze_count < max_snooze) {
                $("#question").html(Mustache.render(lastPageTmpl, pageData));
                app.snoozeNotif();
                localStore.snoozed = 1;
                localStore.snooze_count++;
                console.log("\tAfter increasing - localStore.snooze_count: " + localStore.snooze_count);
                console.log("\tActual status of snoozed after increased the count:" + localStore.snoozed);
            } else {
                localStore.snooze_count = 0;
                var custom_message = {
                    message: "Questo è stato l'ultimo reminder, il nuovo questionario ti verrà proposto alla prossima ora stabilita."
                }
                $("#question").html(Mustache.render(lastPageTmpl, custom_message));
            }
            //app.saveData();
            /*
            $("#question").fadeOut(3500,
                        function () {
                            navigator.app.exitApp();
                        });
            */

        }
        //If you choose to implement the snooze function, uncomment the else in the statement below
        else if (question_index == -1) {
            $("#question").html(Mustache.render(lastPageTmpl, pageData));
            app.saveDataLastPage();
        }
        //This part of the code says that if the participant has completed the entire questionnaire,
        //ExperienceSampler should create a completed tag for it.
        //This tag will be used to count the number of completed questionnaires participants have completed
        //at the end of each day
        //The time stamp created here will also be used to create an end time for your restructured data
        else {
            $("#question").html(Mustache.render(lastPageTmpl, pageData));
            var datestamp = new Date();
            var year = datestamp.getFullYear(), month = datestamp.getMonth()+1, day = datestamp.getDate(), hours = datestamp.getHours(), minutes = datestamp.getMinutes(), seconds = datestamp.getSeconds(), milliseconds = datestamp.getMilliseconds();
            localStore[uniqueKey + '.' + "completed" + "_" + "completedSurvey" + "_" + year + "_" + month + "_" + day + "_" + hours + "_" + minutes + "_" + seconds + "_" + milliseconds] = 1;
            app.saveDataLastPage();
        }
    },

    /* Initialize the whole thing */
    init: function () {
        //First, we assign a value to the unique key when we initialize ExperienceSampler
        uniqueKey = new Date().getTime();
        //The statement below states that if there is no participant id or if the participant id is left blank,
        //ExperienceSampler would present the participant set up questions
        if (localStore.participant_id === " " || !localStore.participant_id || localStore.participant_id == "undefined") {
            cordova.plugins.notification.local.requestPermission(function (granted) {
                console.log("Init - The permission has been granted: " + granted)
             });
            localStore["snooze_count"] = 0;
            //window.localStorage.setItem("snooze_count", JSON.stringify(0))
            console.log("Init - localStore.snooze_count: " + localStore.snooze_count);
            // NB The questions has been shuffled globally.
            app.renderQuestion(-NUMSETUPQS);
            console.log("app.init() - PID: " + localStore.participant_id);
            console.log(localStore);
        }
        //otherwise ExperienceSampler should just save the unique key and display the first question in survey questions  
        else {
            uniqueKey = new Date().getTime();
            localStore.uniqueKey = uniqueKey;
            var startTime = new Date(uniqueKey);
            var syear = startTime.getFullYear(), smonth = startTime.getMonth()+1, sday = startTime.getDate(), shours = startTime.getHours(), sminutes = startTime.getMinutes(), sseconds = startTime.getSeconds(), smilliseconds = startTime.getMilliseconds();
            localStore[uniqueKey + "_" + "startTime" + "_" + syear + "_" + smonth + "_" + sday + "_" + shours + "_" + sminutes + "_" + sseconds + "_" + smilliseconds] = 1;
            // NB The questions has been shuffled globally.
            app.renderQuestion(0);
        }
        localStore.snoozed = 0;
    },

    /* Record User Responses */
    recordResponse: function (button, count, type) {
        //uncomment up to "localStore[uniqueRecord] = response;" to test whether app is recording and sending data correctly (Stage 2 of Customization)
        //This tells ExperienceSampler how to save data from the various formats
        //Record date (create new date object)
        var datestamp = new Date();
        var current_response_time = datestamp.getTime();
        var day_in_milliseconds = 86400000;
        var year = datestamp.getFullYear(), month = datestamp.getMonth()+1, day = datestamp.getDate(), hours = datestamp.getHours(), minutes = datestamp.getMinutes(), seconds = datestamp.getSeconds(), milliseconds = datestamp.getMilliseconds();
        //Record value of text field
        var response, currentQuestion, uniqueRecord;
        if (type == 'text') {
            response = button.val();
            // remove newlines from user input
            response = response.replace(/(\r\n|\n|\r)/g, ""); //encodeURIComponent(); decodeURIComponent()
            currentQuestion = button.attr('id').slice(0, -1);
        }
        else if (type == 'number') {
            response = button.val();
            // remove newlines from user input
            response = response.replace(/(\r\n|\n|\r)/g, ""); //encodeURIComponent(); decodeURIComponent()
            currentQuestion = button.attr('id').slice(0, -1);
        }
        else if (type == 'slider') {
            response = button.split(/,(.+)/)[1];
            currentQuestion = button.split(",", 1);
        }
        //Record the array
        else if (type == 'checklist') {
            response = button.split(/,(.+)/)[1];
            currentQuestion = button.split(",", 1);
        }
        else if (type == 'instructions') {
            response = button.split(/,(.+)/)[1];
            currentQuestion = button.split(",", 1);
        }
        //Record value of clicked button
        else if (type == 'mult1') {
            response = button.value;
            //Create a unique identifier for this response
            currentQuestion = button.id.slice(0, -1);
        }
        //Record value of clicked button
        else if (type == 'mult2') {
            response = button.value;
            //Create a unique identifier for this response
            currentQuestion = button.id.slice(0, -1);
        }
        else if (type == 'datePicker') {
            response = button.split(/,(.+)/)[1];
            currentQuestion = button.split(",", 1);
        }
        else if (type == 'dateAndTimePicker') {
            response = button.split(/,(.+)/)[1];
            currentQuestion = button.split(",", 1);
        }
        else if (type == 'timePicker') {
            response = button.val();
            currentQuestion = button.attr('id').slice(0, -1);
        }
        if (count <= -1) { 
            uniqueRecord = currentQuestion 
        }
        else { 
            uniqueRecord = uniqueKey + "_" + currentQuestion + "_" + year + "_" + month + "_" + day + "_" + hours + "_" + minutes + "_" + seconds + "_" + milliseconds; 
        }
        //     //Save this to local storage
        localStore[uniqueRecord] = response;
        // console.log("parseInt(current_response_time): "+ parseInt(current_response_time));
        // console.log("parseInt(localStore[\"StartTime\"]): "+ parseInt(localStore["StartTime"]));
        // console.log("expression: " + (parseInt(current_response_time) - parseInt(localStore["StartTime"])));
        // console.log("Expression (day_in_milliseconds * 13): " + (day_in_milliseconds * 13) );
        // console.log("Expression (12 * 60 * 60 * 1000): " + (12 * 60 * 60 * 1000) )
        // console.log("Expression ((day_in_milliseconds * 13) + (12 * 60 * 60 * 1000)):" + ((day_in_milliseconds * 13) + (12 * 60 * 60 * 1000)) );
        //      


        //      /*Question Logic Statements*/
        
        if (count == -1) {
            var onSuccess = function (position) {
                console.log('Latitude: ' + position.coords.latitude + '\n' +
                    'Longitude: ' + position.coords.longitude + '\n' +
                    'Accuracy: ' + position.coords.accuracy + '\n' +
                    'Speed: ' + position.coords.speed + '\n' +
                    'Timestamp: ' + position.timestamp + '\n');
            };

            // onError Callback receives a PositionError object
            //
            var onError = function (error) {
                console.log('code: ' + error.code + '\n' +
                    'message: ' + error.message + '\n');
            };
            var options = {
                enableHighAccuracy: true,
                maximumAge: 0,
                timeout: 30000
            };
            navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
            app.renderLastPage(lastPage[2], count);
        }
        else if (count == SNOOZEQ && response == 1) {
            app.renderLastPage(lastPage[1], count);
        }
        else if (count < surveyQuestions.length - 1) {
            //console.log("Sono arrivato alla question render < di length-1." + count);
            if (count == -NUMSETUPQS) {
                //console.log("I'm scheduling the notification.");
                app.scheduleNotifs();
            }
            localStore.snooze_count = 0;
            $("#question").fadeOut(400, function () {
                $("#question").html("");
                app.renderQuestion(count + 1);
            });

        } else {
            //console.log("Sono arrivato alla question render == length-1." + count);
            if (count == GPSQ) {
                if (response == 1) {
                    // onSuccess Callback
                    // This method accepts a Position object, which contains the
                    // current GPS coordinates
                    //
                    $("#question").html("<h3>Rilevazione GPS in corso.<br>Attendere prego.</h3>");
                    console.log("Sono arrivato alla domanda GPS e ho risposto di si.");

                    var goingOnWithTheFlow = function(){
                        if ( (parseInt(current_response_time) - parseInt(localStore["StartTime"])) >= ((day_in_milliseconds * 13) + (12 * 60 * 60 * 1000))) { // This line is for checking 4 days of notifications: day * 3 + ### <-- this is the fourth day. For 2: day*1 + ###
                            app.renderLastPage(lastPage[3], count);
                        } else {
                            app.renderLastPage(lastPage[0], count);
                        };

                    };
                    
                    var onSuccess = function (position) {
                        //console.log('Latitude: ' + position.coords.latitude + '\n' +
                            // 'Longitude: ' + position.coords.longitude + '\n' +
                            // 'Accuracy: ' + position.coords.accuracy + '\n' +
                            // 'Speed: ' + position.coords.speed + '\n' +
                            // 'Timestamp: ' + position.timestamp + '\n');
                        localStore[uniqueKey+"_geolocation_latitude"] = "'" + position.coords.latitude;
                        localStore[uniqueKey+"_geolocation_longitude"] = "'" + position.coords.longitude;
                        localStore[uniqueKey+"_geolocation_accuracy"] = "'" + position.coords.accuracy;
                        localStore[uniqueKey+"_geolocation_speed"] = "'" + position.coords.speed;
                        localStore[uniqueKey+"_geolocation_timestamp"] = "'" + position.timestamp;
                        //app.saveData();
                        goingOnWithTheFlow();

                    };
                    console.log("Ho allocato la funzione Success.");

                    // onError Callback receives a PositionError object
                    //
                    var onError = function (error) {
                        console.log('code: ' + error.code + '\n' +
                            'message: ' + error.message + '\n');
                        goingOnWithTheFlow();
                    };
                    console.log("Ho allocato la funzione Error.");
                    var options = {
                        enableHighAccuracy: true,
                        maximumAge: 0,
                        timeout: 30000
                    };
                    navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
                    console.log("Ho chiamato la geolocation.");
                }
                else {
                    if ( (parseInt(current_response_time) - parseInt(localStore["StartTime"])) >= ((day_in_milliseconds * 13) + (12 * 60 * 60 * 1000))) { // This line is for checking 4 days of notifications: day * 3 + ### <-- this is the fourth day. For 2: day*1 + ###
                        app.renderLastPage(lastPage[3], count);
                    } else {
                        app.renderLastPage(lastPage[0], count);
                    };
                };
            };
        };
    },

    /* Prepare for Resume and Store Data */
    /* Time stamps the current moment to determine how to resume */
    pauseEvents: function () {
        console.log("app.pauseEvents()");
        localStore.pause_time = new Date().getTime();
        localStore.uniqueKey = uniqueKey;
        if (localStore.participant_id === " " || !localStore.participant_id || localStore.participant_id == "undefined") {
            console.log("Not saving since PID is undefined: " + localStore.participant_id);
        } else {
            //app.saveData();
            console.log("On Pause Event - Decided to not Save.")
        }
    },

    sampleParticipant: function () {
        //console.log("app.sampleParticipant()");
        var current_moment = new Date();
        var current_time = current_moment.getTime();
        // console.log("\tcurrent_time: "+current_time)
        // console.log("\tlocalStore.pause_time: "+localStore.pause_time)
        // console.log("\tcurrent_time - localStore.pause_time: "+ (current_time - localStore.pause_time))
        // console.log("\tlocalStore.snoozed: "+localStore.snoozed)
        //change X to the amount of time the participant is locked out of the app for in milliseconds
        //e.g., if you want to lock the participant out of the app for 10 minutes, replace X with 600000
        //If you don't have a snooze feature, remove the "|| localStore.snoozed == 1"
        if ((current_time - localStore.pause_time) > 600000 || localStore.snoozed == 1) {
            console.log("\tFinally 10 minutes have passed.")
            uniqueKey = new Date().getTime();
            localStore.snoozed = 0;
            var startTime = new Date(uniqueKey);
            var syear = startTime.getFullYear(), smonth = startTime.getMonth()+1, sday = startTime.getDate(), shours = startTime.getHours(), sminutes = startTime.getMinutes(), sseconds = startTime.getSeconds(), smilliseconds = startTime.getMilliseconds();
            localStore[uniqueKey + "_" + "startTime" + "_" + syear + "_" + smonth + "_" + sday + "_" + shours + "_" + sminutes + "_" + sseconds + "_" + smilliseconds] = 1;
            // Shuffling questions
            surveyQuestionsGoals = shuffle_array(surveyQuestionsGoals);
            surveyQuestionsHas = shuffle_array(surveyQuestionsHas);
            surveyQuestions = surveyQuestionsInit.concat(surveyQuestionsGoals).concat(surveyQuestionsInstrHas).concat(surveyQuestionsHas).concat(surveyQuestionsEnd);
            
            app.renderQuestion(0);
        }
        else {
            //console.log("\tStill 10 minutes have not passed.")
            uniqueKey = localStore.uniqueKey;
        }

        if (localStore.participant_id === " " || !localStore.participant_id || localStore.participant_id == "undefined") {
            console.log("Not saving since PID is undefined: " + localStore.participant_id);
            //app.saveData();
        }

    },

    //uncomment this function to test data saving function (Stage 2 of Customization)
    retrySaveOnError: function() {
        var randomMilliseconds = Math.floor((Math.random() * 90) + 45) * 1000;
        console.log("Sto riprovando! "+n_retry)
        setTimeout(function(){
            n_retry = n_retry +1;
            app.saveDataLastPage();
        }, randomMilliseconds);

    },

    saveDataLastPage: function () {
        console.log("Calling - saveDataLastPage");
        var storage = JSON.stringify(localStore);
        var storage_save = JSON.parse(storage);
        $.ajax({
            type: 'post',
            url: 'https://script.google.com/macros/s/AKfycbxRn2yYO45e7LxoCKBDNKWMlul1fymve1BpdMe4CYeET-BYpDLzeoK0IsGtgEBQV8fDgg/exec',
            data: storage_save,
            crossDomain: true,
            success: function (result) {

                console.log("saveDataLastPage result[\"result\"]: "+result["result"]);
                if (result["result"] == "error"){

                    console.log("saveDataLastPage SuccessFunction but ERROR SPOTTED: " + JSON.stringify(result));
                    console.log("saveDataLastPage SuccessFunction but ERROR SPOTTED - specific error: " + result["error"]);

                    //$("#question").html("<h3>Si è verificato un errore. Ti preghiamo di riprovare nuovamente. Se il problema persiste, contatta i ricercatori (studiocomportamentiunimib@gmail.com).</h3><br><button>Riprovare</button>");
                    //$("#question button").click(function () {
                    //    n_retry = n_retry +1;
                    //    console.log("Sto riprovando! "+n_retry)
                    //    $("#question").html("<h3>Sto riprovando il salvataggio. Attendere prego.</h3>");
                    //    app.saveDataLastPage();
                    //}
                    //);
                    if (n_retry < 5){
                        app.retrySaveOnError();
                    };
                } else if (result["result"] == "success"){
                    var pid = localStore.participant_id;
                    var snoozed = localStore.snoozed;
                    var uniqueKey = localStore.uniqueKey;
                    var pause_time = localStore.pause_time;
                    var snooze_count = localStore.snooze_count;
    
                    localStore.clear();
                    localStore["participant_id"] = pid;
                    localStore["snoozed"] = snoozed;
                    localStore["uniqueKey"] = uniqueKey;
                    localStore["pause_time"] = pause_time;
                    localStore["snooze_count"] = snooze_count;
                    

                    console.log("Ho chiamato app.saveDataLastPage() e sono success per davvero. PID: " + localStore.participant_id + " || result: " + JSON.stringify(result));

                    $("#question").html("<h3>Le tue risposte sono state registrate correttamente. Grazie.</h3>");
                    /*$("#question").fadeOut(3500,
                                function () {
                                    navigator.app.exitApp();
                                });
                    */
                } else {

                    console.log("Ho chiamato app.saveDataLastPage() e sono success ma non capisco un cazzo del messaggio di risposta. PID: " + localStore.participant_id + " || result: " + JSON.stringify(result));
                    if (n_retry < 5){
                        app.retrySaveOnError();
                    };
                    // QUI COSA FARE SE IL MESSAGGIO NON è TRA QUELLI PREVISTI????
                    // SEGA MENTALE INUTILE??
                    
                    //$("#question").html("<h3>Sono stati riscontrati errori lato server. Prego avvisare studiocomportamentiunimib@gmail.com. Grazie.</h3>");
                }

                
            },
            error: function (request, error) {
                // TODO: Implementare funzione di RETRY del save per 5 minuti
                console.log("saveDataLastPage ErrorFunction request: " + JSON.stringify(request));
                console.log("saveDataLastPage ErrorFunction error: " + error);
                //$("#question").html("<h3>Si è verificato un errore. Ti preghiamo di riprovare nuovamente. Se il problema persiste, contatta i ricercatori (studiocomportamentiunimib@gmail.com).</h3><br><button>Riprovare</button>");
                //$("#question button").click(function () {
                //    n_retry = n_retry +1;
                //    console.log("Sto riprovando! "+n_retry)
                //    $("#question").html("<h3>Sto riprovando il salvataggio. Attendere prego.</h3>");
                //    app.saveDataLastPage();
                //}
                //);
                if (n_retry < 5){
                    app.retrySaveOnError();
                };
            }
        });
    },

    //uncomment this function to test data saving function (Stage 2 of Customization)
    saveData: function () {
        console.log("Calling - saveData");
        var storage = JSON.stringify(localStore);
        //console.log("PRE storage: " + storage);
        var storage_save = JSON.parse(storage);
        $.ajax({
            type: 'post',
            url: 'https://script.google.com/macros/s/AKfycbxRn2yYO45e7LxoCKBDNKWMlul1fymve1BpdMe4CYeET-BYpDLzeoK0IsGtgEBQV8fDgg/exec',
            data: storage_save,
            crossDomain: true,
            success: function (result) {
                /*var pid = localStore.participant_id, snoozed = localStore.snoozed, uniqueKey = localStore.uniqueKey; snooze_count = localStore.snooze_count;
                localStore.participant_id = pid;
                localStore.snoozed = snoozed;
                localStore.uniqueKey = uniqueKey;
                localStore.snooze_count = snooze_count;*/
                console.log("Ho chiamato app.SaveData() e sono success. PID: " + localStore.participant_id + "\tQuesti sono i dati dentro Results: " + result.result);
            },
            error: function (request, error) {
                console.log("saveData ErrorFunction request: " + request);
                console.log("saveData ErrorFunction error: " + error);
            }
        });

        //console.log("POST storage: " + JSON.stringify(localStore));
    },

    // Local Notifications Javascript
    // Stage 5 of Customization
    //This code is for a interval-contingent design where all participants answer the questionnaire at the same time
    //(i.e., not customized to their schedule)
    scheduleNotifs: function () {
        //Section 1 - Declaring necessary variables
        //need an interval variable,
        var interval1, interval2, interval3, interval4, interval5;
        //a variable for the notification id
        var a, b, c, d, e;
        //one to represent each of new dates to be calculated for each signal
        var date1, date2, date3, date4, date5;
        //Then you need a variable to represent the amount of time from now until the first signal
        var nextDiaryLag
        //Then you can declare any values that you might use more than once such as the number of milliseconds in a day
        var day = 86400000;
        //You'll also need to get time the app is being installed
        var now = new Date().getTime();
        //Now you can use the date object approach to set the time of the first signal
        //in this example, we will set it to 8PM
        var startDate = new Date();
        var startDay = startDate.getDate();
        var startTime = startDate.setDate(startDay + 1);
        //var startTime = startDate.setDate(startDay);
        // then set the time of your first survey in this line. 0 = midnight; 20 = 8 PM
        //var startTimeHours = new Date(startTime).setHours(10, 0, 0, 0);
        var startTimeHours = new Date(startTime).setHours(10, 00, 0, 0);


        //Now calculate the amount of time between installation time and the first signal
        nextDiaryLag = parseInt(startTimeHours) - parseInt(now);

        //var testLag = 60000; // TODO: Remember to change it back!

        //Section 2 to 5 go inside the for loop
        // Set X to the length of your experience sampling period (i.e., how many days you will
        // be collecting data from your participants)
        var number_of_days = 14;
        for (i = 0; i < number_of_days; i++) {

            //Section 2 - Calculate time intervals
            //For this design you just calculate how many milliseconds until the first signal and then add multiples of the
            //number of milliseconds in day to this so that it fires everyday of your experience sampling data collection period

            interval1 = nextDiaryLag + day * i;
            interval2 = interval1 + parseInt(10800) * 1000;
            interval3 = interval2 + parseInt(10800) * 1000;
            interval4 = interval3 + parseInt(10800) * 1000;
            interval5 = interval4 + parseInt(10800) * 1000;
            
            // The following is used for test
            // interval1 = nextDiaryLag + day*i;
            // interval2 = interval1 + testLag;
            // interval3 = interval2 + testLag;
            // interval4 = interval3 + testLag;
            // interval5 = interval4 + testLag;

            //now convert this interval into a new date object that the plugin can use to schedule your notification
            date1 = new Date(now + interval1);
            date2 = new Date(now + interval2);
            date3 = new Date(now + interval3);
            date4 = new Date(now + interval4);
            date5 = new Date(now + interval5);

            //Section 3 - Creating Unique Ids - create a unique notification id so notifications don't overwrite each other
            //set it to the counter value to ensure it is unique
            a = 101 + (parseInt(i) * 100);
            b = 102 + (parseInt(i) * 100);
            c = 103 + (parseInt(i) * 100);
            d = 104 + (parseInt(i) * 100);
            e = 105 + (parseInt(i) * 100);

            //Section 4 - Scheduling the notification
            //Now put all these properties into the scheduling function of the plugin
            cordova.plugins.notification.local.schedule({ icon: 'ic_launcher', id: a, trigger: {at: date1}, text: 'E\' l\'ora di compilare il questionario', title: 'Diary Survey', foreground: true });
            cordova.plugins.notification.local.schedule({ icon: 'ic_launcher', id: b, trigger: {at: date2}, text: 'E\' l\'ora di compilare il questionario', title: 'Diary Survey', foreground: true });
            cordova.plugins.notification.local.schedule({ icon: 'ic_launcher', id: c, trigger: {at: date3}, text: 'E\' l\'ora di compilare il questionario', title: 'Diary Survey', foreground: true });
            cordova.plugins.notification.local.schedule({ icon: 'ic_launcher', id: d, trigger: {at: date4}, text: 'E\' l\'ora di compilare il questionario', title: 'Diary Survey', foreground: true });
            cordova.plugins.notification.local.schedule({ icon: 'ic_launcher', id: e, trigger: {at: date5}, text: 'E\' l\'ora di compilare il questionario', title: 'Diary Survey', foreground: true });

            //Section 5 - Recording notifications
            //Now you want to record your notifications to make sure that they have been scheduled
            //You can also calculate response latencies if you with these values later if you want
            localStore[uniqueKey+"_notification_" + a] = localStore.participant_id + "_" + a + "_" + date1;
            localStore[uniqueKey+"_notification_" + b] = localStore.participant_id + "_" + b + "_" + date2;
            localStore[uniqueKey+"_notification_" + c] = localStore.participant_id + "_" + c + "_" + date3;
            localStore[uniqueKey+"_notification_" + d] = localStore.participant_id + "_" + d + "_" + date4;
            localStore[uniqueKey+"_notification_" + e] = localStore.participant_id + "_" + e + "_" + date5;
        }
        localStore["StartTime"] = startTimeHours;
    },

    // This code is for signal-contingent designs with varying time intervals between notifications
    // scheduleNotifs:function() {
    //      //Section 1 - Declaring necessary variables
    //      //Declares the number of intervals between the notifications for each day (i.e., if beeping participants 6 times, declare 6 intervals)
    //     var interval1, interval2, interval3, interval4, interval5, interval6;

    //      //Declares a variable to represent the id of each notification for the day
    //      //Declare as many letters as you have intervals (i.e., 6 intervals, declare 6 ids)
    //     var a, b, c, d, e, f;

    //      //Declare a variable to represent new date to be calculated for each beep
    //      //That is, if there are 6 intervals, declare 6 new dates
    //     var date1, date2, date3, date4, date5, date6;

    //      //The statement below declares the start and end time of the daily data collection period
    //      //These variables are not necessary if the start and end time of the daily data collection period do not vary across the experience
    //      //sampling data collection period
    //     var currentMaxHour, currentMaxMinute, currentMinHour, currentMinMinute, nextMinHour, nextMinMinute;

    //      //The next three lines create variables for the present time when the notifications are being scheduled
    //     var dateObject = new Date();
    //     var now = dateObject.getTime();
    //     var dayOfWeek = dateObject.getDay(), currentHour = dateObject.getHours(), currentMinute = dateObject.getMinutes();

    //      //The next variables represent the amount of time between the end of the data collection to the start of the next one (nightlyLag), 
    //      //the interval between the scheduling time and the start of the first data collection period (currentLag), the maximum amount of time
    //      //in the data collection period (maxInterval), and the time between until the end of the next data collection period (in our case 
    //      //dinner time; dinnerInterval)
    //     var currentLag, maxInterval, dinnerInterval;

    //      //These represents the participants time values 
    //      var weekendDinnerTime = localStore.weekendDinnerTime.split(":");
    //      var weekendWakeTime = localStore.weekendWakeTime.split(":");
    //      var weekdayDinnerTime = localStore.weekdayDinnerTime.split(":");
    //      var weekdayWakeTime = localStore.weekdayWakeTime.split(":");

    //      //Then you can declare any values that you might use more than once such as the number of milliseconds in a day
    //      var day = 86400000;
    //      var minDiaryLag = 6300000;
    //      var randomDiaryLag = 1800000;
    //      var minDiaryLagAfterDinner = 5400000;

    //      //This is a loop that repeats this block of codes for the number of days there are in the experience sampling period
    //      //Replace X with the number of days in the experience sampling period (e.g., collecting data for 7 days, replace X with 7)
    //      //Note that iOS apps can only have 64 unique notifications, so you should keep that in mind if you are collecting data 
    //      //for more than longer periods of time
    //     for (i = 0; i < X; i++)
    //     {
    //      //The code below (up to "else { nightlyLag = ...}" is only necessary if you allow the daily data collection period to vary across 
    //      //weekdays and weekends
    //         var alarmDay = dayOfWeek + 1 + i;
    //         if (alarmDay > 6) {alarmDay = alarmDay-7;}
    //         //enter time weekendDinnerTime hour and then enter weekendDinnerTime minute
    //              if (alarmDay > 6) {alarmDay = alarmDay - 7;}
    //              if (alarmDay == 0 || alarmDay == 6) {
    //                  currentMaxHour = weekendDinnerTime[0];
    //                  currentMaxMinutes = weekendDinnerTime[1];
    //                  currentMinHour = weekendWakeTime[0];
    //                  currentMinMinutes = weekendWakeTime[1];
    //                  if (alarmDay == 0) {
    //                      nextMinHour = weekdayWakeTime[0];
    //                      nextMinMinutes = weekdayWakeTime[1];
    //                  }
    //                  else {
    //                      nextMinHour = weekendWakeTime[0];
    //                      nextMinMinutes = weekendWakeTime[1];
    //                  }
    //                  currentLag = (((((24 - parseInt(currentHour) + parseInt(weekendWakeTime[0]))*60) - parseInt(currentMinute) + parseInt(weekendWakeTime[1]))*60)*1000);
    //              
    //              }
    //              else {
    //                  currentMaxHour = weekdayDinnerTime[0];
    //                  currentMaxMinutes = weekdayDinnerTime[1];
    //                  currentMinHour = weekdayWakeTime[0];
    //                  currentMinMinutes = weekdayWakeTime[1];                 
    //                  if (alarmDay == 5) {
    //                      nextMinHour = weekendWakeTime[0];
    //                      nextMinMinutes = weekendWakeTime[1];
    //                  }
    //                  else {
    //                      nextMinHour = weekdayWakeTime[0];
    //                      nextMinMinutes = weekdayWakeTime[1];                
    //                  }
    //                 currentLag = (((((24 - parseInt(currentHour) + parseInt(weekdayWakeTime[0]))*60) - parseInt(currentMinute) + parseInt(weekdayWakeTime[1]))*60)*1000);
    //              }
    //              if (alarmDay == 5 || alarmDay == 0) {nightlyLag = currentLag;}
    //              else {
    //              nightlyLag= (((((24 - parseInt(currentHour) + parseInt(nextMinHour))*60) - parseInt(currentMinute) + parseInt(nextMinMinutes))*60)*1000);
    //              }

    //         //The maxInterval is the number of milliseconds between wakeup time and dinner time
    //         maxInterval = (((((parseInt(currentMaxHour) - parseInt(currentMinHour))*60) + parseInt(currentMaxMinute) - parseInt(currentMinMinute))*60)*1000);
    //          //This part of the code calculates how much time there should be between the questionnaires
    //          //Change X to the minimum amount of time that should elapse between beeps in seconds
    //          //Change Y to the amount of additional time in seconds that should elapse to reach the maximum amount of time
    //          //The part of the code that accompanies Y randomly generates a number that allows for notifications to occur randomly between X and X+Y after the previous beep
    //          //That is, X + Y = maximum amount of time that can elapse between beeps
    // 
    //          //If designing an interval-based design, delete "Math.round(Math.random()*Y)+" and replace X with the amount of time in seconds between each beep
    //              interval1 = parseInt(currentLag) + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag)) + day*i;
    //              interval2 = interval1 + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag));
    //              interval3 = interval2 + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag));
    //              interval4 = interval3 + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag));
    //              interval5 = interval4 + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag));
    //              interval6 = interval5 + (parseInt(Math.round(Math.random()*randomDiaryLag)+minDiaryLag));

    //    
    //          //This part of the code calculates a unique ID for each notification     
    //         a = 101+(parseInt(i)*100);
    //         b = 102+(parseInt(i)*100);
    //         c = 103+(parseInt(i)*100);
    //         d = 104+(parseInt(i)*100);
    //         e = 105+(parseInt(i)*100);
    //         f = 106+(parseInt(i)*100);

    //
    //          //This part of the code calculates the time when the notification should be sent by adding the time interval to the current date and time        
    //         date1 = new Date(now + interval1);
    //         date2 = new Date(now + interval2);
    //         date3 = new Date(now + interval3);
    //         date4 = new Date(now + interval4);
    //         date5 = new Date(now + interval5);
    //         date6 = new Date(now + interval6);

    //         
    //          //This part of the code schedules the notifications
    //          cordova.plugins.notification.local.schedule([
    //              {icon: 'ic_launcher', id: a, at: date1, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'}, 
    //              {icon: 'ic_launcher', id: b, at: date2, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'},
    //              {icon: 'ic_launcher', id: c, at: date3, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'},
    //              {icon: 'ic_launcher', id: d, at: date4, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'},
    //              {icon: 'ic_launcher', id: e, at: date5, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'},
    //              {icon: 'ic_launcher', id: f, at: date6, text: 'Time for your next Diary Survey!', title: 'Diary Surveys'}]);

    //          //This part of the code records when the notifications are scheduled for and sends it to the server
    //          localStore['notification_' + i + '_1'] = localStore.participant_id + "_" + a + "_" + date1;
    //          localStore['notification_' + i + '_2'] = localStore.participant_id + "_" + b + "_" + date2;
    //          localStore['notification_' + i + '_3'] = localStore.participant_id + "_" + c + "_" + date3;
    //          localStore['notification_' + i + '_4'] = localStore.participant_id + "_" + d + "_" + date4;
    //          localStore['notification_' + i + '_5'] = localStore.participant_id + "_" + e + "_" + date5;
    //          localStore['notification_' + i + '_6'] = localStore.participant_id + "_" + f + "_" + date6;
    //     }
    // },

    //Stage 4 of Customization
    //Uncomment lines inside the snoozeNotif function to test the snooze scheduling notification function
    //Replace X with the number of seconds you want the app to snooze for (e.g., 10 minutes is 600 seconds)
    //You can also customize the Title of the message, the snooze message that appears in the notification
    snoozeNotif: function () {
        var now = new Date().getTime();
        var snoozeDate = new Date(now + 900 * 1000);
        //var snoozeDate = new Date(now + 15*1000); // TODO: Remember to change it back
        var id = '99';
        cordova.plugins.notification.local.schedule({
            icon: 'ic_launcher',
            id: id,
            title: 'Snooze message',
            text: 'Ti ricordiamo di compilare il questionario',
            trigger: { at: snoozeDate },
            foreground: true,
        });
    },
    //This function forces participants to respond to an open-ended question if they have left it blank
    validateResponse: function (data) {
        var text = data.val();
        //         console.log(text);
        if (text === "") {
            return false;
        } else {
            return true;
        }
    },
    validateNumber: function (data) {
        var num = data.val();
        //         console.log(text);
        if (num === "") {
            return false
        }
        else if (isNaN(num)) {
            return false;
        }
        else {
            return true;
        }
    },
    validateTime: function (data) {
        var time = data.val();
        if (time === "") {
            return false
        }
        else {
            return true
        }
    }
};

