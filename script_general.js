(function () {
    var c = {};
    function trans(e, f) {
        var g = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
        c[g[0x0]] = g;
        return '';
    }
    function regTextVar(h, i) {
        var j = ![];
        i = i['toLowerCase']();
        var k = function () {
            var t = this['get']('data');
            t['updateText'](t['translateObjs'][h]);
        };
        var l = function (u) {
            var v = u['data']['nextSelectedIndex'];
            if (v >= 0x0) {
                var w = u['source']['get']('items')[v];
                var x = function () {
                    w['unbind']('start', x, this);
                    k['call'](this);
                };
                w['bind']('start', x, this);
            } else
                k['call'](this);
        };
        var m = function (y) {
            return function (z) {
                if (y in z) {
                    k['call'](this);
                }
            }['bind'](this);
        };
        var n = function (A, B) {
            return function (C, D) {
                if (A == C && B in D) {
                    k['call'](this);
                }
            }['bind'](this);
        };
        var o = function (E, F, G) {
            for (var H = 0x0; H < E['length']; ++H) {
                var I = E[H];
                var J = I['get']('selectedIndex');
                if (J >= 0x0) {
                    var K = F['split']('.');
                    var L = I['get']('items')[J];
                    if (G !== undefined && !G['call'](this, L))
                        continue;
                    for (var M = 0x0; M < K['length']; ++M) {
                        if (L == undefined)
                            return '';
                        L = 'get' in L ? L['get'](K[M]) : L[K[M]];
                    }
                    return L;
                }
            }
            return '';
        };
        var p = function (N) {
            var O = N['get']('player');
            return O !== undefined && O['get']('viewerArea') == this['getMainViewer']();
        };
        switch (i) {
        case 'title':
        case 'subtitle':
            var r = function () {
                switch (i) {
                case 'title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                }
            }();
            if (r) {
                return function () {
                    var P = this['_getPlayListsWithViewer'](this['getMainViewer']());
                    if (!j) {
                        for (var Q = 0x0; Q < P['length']; ++Q) {
                            P[Q]['bind']('changing', l, this);
                        }
                        j = !![];
                    }
                    return o['call'](this, P, r, p);
                };
            }
            break;
        default:
            if (i['startsWith']('quiz.') && 'Quiz' in TDV) {
                var s = undefined;
                var r = function () {
                    switch (i) {
                    case 'quiz.questions.answered':
                        return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                    case 'quiz.question.count':
                        return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                    case 'quiz.items.found':
                        return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                    case 'quiz.item.count':
                        return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                    case 'quiz.score':
                        return TDV['Quiz']['PROPERTY']['SCORE'];
                    case 'quiz.score.total':
                        return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                    case 'quiz.time.remaining':
                        return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                    case 'quiz.time.elapsed':
                        return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                    case 'quiz.time.limit':
                        return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                    case 'quiz.media.items.found':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                    case 'quiz.media.item.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                    case 'quiz.media.questions.answered':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                    case 'quiz.media.question.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                    case 'quiz.media.score':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                    case 'quiz.media.score.total':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                    case 'quiz.media.index':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                    case 'quiz.media.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                    case 'quiz.media.visited':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                    default:
                        var R = /quiz\.([\w_]+)\.(.+)/['exec'](i);
                        if (R) {
                            s = R[0x1];
                            switch ('quiz.' + R[0x2]) {
                            case 'quiz.score':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            }
                        }
                    }
                }();
                if (r) {
                    return function () {
                        var S = this['get']('data')['quiz'];
                        if (S) {
                            if (!j) {
                                if (s != undefined)
                                    if (s == 'global') {
                                        var U = this['get']('data')['quizConfig'];
                                        var W = U['objectives'];
                                        for (var Y = 0x0, a0 = W['length']; Y < a0; ++Y) {
                                            S['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], n['call'](this, W[Y]['id'], r), this);
                                        }
                                    } else {
                                        S['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], n['call'](this, s, r), this);
                                    }
                                else
                                    S['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], m['call'](this, r), this);
                                j = !![];
                            }
                            try {
                                var a1 = 0x0;
                                if (s != undefined) {
                                    if (s == 'global') {
                                        var U = this['get']('data')['quizConfig'];
                                        var W = U['objectives'];
                                        for (var Y = 0x0, a0 = W['length']; Y < a0; ++Y) {
                                            a1 += S['getObjective'](W[Y]['id'], r);
                                        }
                                    } else {
                                        a1 = S['getObjective'](s, r);
                                    }
                                } else {
                                    a1 = S['get'](r);
                                    if (r == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                        a1 += 0x1;
                                }
                                return a1;
                            } catch (a2) {
                                return undefined;
                            }
                        }
                    };
                }
            }
            break;
        }
        return '';
    }
    function createQuizConfig(player, a3) {
        var a4 = {};
        a4['player'] = player;
        a4['playList'] = a3;
        function a5(a8) {
            for (var a9 = 0x0; a9 < a8['length']; ++a9) {
                var aa = a8[a9];
                if ('id' in aa)
                    player[aa['id']] = aa;
            }
        }
        if (a4['questions']) {
            a5(a4['questions']);
            for (var a6 = 0x0; a6 < a4['questions']['length']; ++a6) {
                var a7 = a4['questions'][a6];
                a5(a7['options']);
            }
        }
        if (a4['objectives']) {
            a5(a4['objectives']);
        }
        if (a4['califications']) {
            a5(a4['califications']);
        }
        if (a4['score']) {
            player[a4['score']['id']] = a4['score'];
        }
        if (a4['question']) {
            player[a4['question']['id']] = a4['question'];
        }
        if (a4['timeout']) {
            player[a4['timeout']['id']] = a4['timeout'];
        }
        player['get']('data')['translateObjs'] = c;
        return a4;
    }
    var d = {"backgroundColorRatios":[0],"definitions": [{"class":"IconButton","data":{"name":"-previous"},"width":92,"visible":false,"backgroundOpacity":0,"cursor":"hand","paddingTop":0,"paddingLeft":0,"horizontalAlign":"center","propagateClick":false,"transparencyActive":true,"paddingBottom":0,"id":"IconButton_3BD6FE66_1C9E_9B08_41AE_65363919CAD0","verticalAlign":"middle","bottom":"35%","top":"35%","toolTipHorizontalAlign":"center","iconURL":"skin/IconButton_3BD6FE66_1C9E_9B08_41AE_65363919CAD0.png","click":"this.loadFromCurrentMediaPlayList(this.mainPlayList, -1, true)","maxHeight":46,"maxWidth":46,"paddingRight":0,"borderRadius":0,"mode":"push","left":"1%","borderSize":0,"minWidth":1,"shadow":false,"minHeight":1},{"class":"IconButton","data":{"name":"-Expand"},"visible":false,"backgroundOpacity":0,"cursor":"hand","paddingTop":0,"paddingLeft":0,"paddingBottom":0,"propagateClick":false,"horizontalAlign":"center","id":"IconButton_069AFCF9_1C9E_98F8_41AA_EDF2EF9939E8","transparencyActive":true,"verticalAlign":"middle","bottom":0,"height":46,"paddingRight":0,"toolTipHorizontalAlign":"center","iconURL":"skin/IconButton_069AFCF9_1C9E_98F8_41AA_EDF2EF9939E8.png","click":"var visibleFunc = function(component) { this.setComponentVisibility(component, true, 0, null, null, false)}.bind(this); visibleFunc(this.Container_10BF264C_1C81_AB18_418E_C228A2BBA487); var invisibleFunc = function(component) { this.setComponentVisibility(component, false, 0, this.effect_307F1ACA_231D_F4CC_41B6_DE1D97EDB043, 'hideEffect', false)}.bind(this); invisibleFunc(this.IconButton_3BD6FE66_1C9E_9B08_41AE_65363919CAD0); invisibleFunc(this.IconButton_069AFCF9_1C9E_98F8_41AA_EDF2EF9939E8); invisibleFunc(this.IconButton_3BF02F26_1C9E_990B_419B_60D4788D76C9)","rollOverIconURL":"skin/IconButton_069AFCF9_1C9E_98F8_41AA_EDF2EF9939E8_rollover.png","maxHeight":46,"maxWidth":46,"borderRadius":0,"mode":"push","left":"40%","borderSize":0,"minWidth":1,"shadow":false,"minHeight":1,"right":"40%"},{"thumbnailUrl":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_t.jpg","id":"panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE","hfovMax":130,"class":"Panorama","hfov":360,"hfovMin":"120%","label":trans('panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE.label'),"frames":[{"cube":{"levels":[{"width":15360,"rowCount":5,"colCount":30,"class":"TiledImageResourceLevel","height":2560,"tags":"ondemand","url":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_0/{face}/0/{row}_{column}.jpg"},{"width":9216,"rowCount":3,"colCount":18,"class":"TiledImageResourceLevel","height":1536,"tags":"ondemand","url":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_0/{face}/1/{row}_{column}.jpg"},{"width":6144,"rowCount":2,"colCount":12,"class":"TiledImageResourceLevel","height":1024,"tags":"ondemand","url":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_0/{face}/2/{row}_{column}.jpg"},{"width":3072,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":512,"tags":["ondemand","preload"],"url":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_0/{face}/3/{row}_{column}.jpg"},{"width":12288,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":2048,"tags":"mobilevr2gen","url":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_0/{face}/vr2gen/0.jpg"}],"class":"ImageResource"},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_t.jpg"}],"partial":false,"pitch":0,"data":{"label":"LARANJA COM FRUTAS"},"vfov":180},{"initialPosition":{"yaw":1.86,"pitch":-52.38,"class":"PanoramaCameraPosition"},"automaticZoomSpeed":10,"class":"PanoramaCamera","initialSequence":"this.sequence_F35A6BD4_F957_CBEA_41E2_7DED9F1F1C8C","hoverFactor":0,"id":"panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_camera"},{"class":"IconButton","data":{"name":"Next"},"width":46,"backgroundOpacity":0,"cursor":"hand","paddingTop":0,"paddingLeft":0,"horizontalAlign":"center","paddingBottom":0,"propagateClick":false,"pressedIconURL":"skin/IconButton_128B7B91_1C86_7909_41B8_9320D8E0D421_pressed.png","id":"IconButton_128B7B91_1C86_7909_41B8_9320D8E0D421","transparencyActive":true,"verticalAlign":"middle","paddingRight":0,"height":46,"toolTipHorizontalAlign":"center","iconURL":"skin/IconButton_128B7B91_1C86_7909_41B8_9320D8E0D421.png","click":"this.loadFromCurrentMediaPlayList(this.mainPlayList, 1, true)","rollOverIconURL":"skin/IconButton_128B7B91_1C86_7909_41B8_9320D8E0D421_rollover.png","borderRadius":0,"mode":"push","borderSize":0,"minWidth":0,"shadow":false,"minHeight":0},{"class":"IconButton","data":{"name":"Previous"},"width":46,"backgroundOpacity":0,"cursor":"hand","paddingTop":0,"paddingLeft":0,"horizontalAlign":"center","paddingBottom":0,"propagateClick":false,"pressedIconURL":"skin/IconButton_11F8C692_1C82_6B0B_41B2_28931AB2B43D_pressed.png","id":"IconButton_11F8C692_1C82_6B0B_41B2_28931AB2B43D","transparencyActive":true,"verticalAlign":"middle","paddingRight":0,"height":46,"toolTipHorizontalAlign":"center","iconURL":"skin/IconButton_11F8C692_1C82_6B0B_41B2_28931AB2B43D.png","click":"this.loadFromCurrentMediaPlayList(this.mainPlayList, -1, true)","rollOverIconURL":"skin/IconButton_11F8C692_1C82_6B0B_41B2_28931AB2B43D_rollover.png","borderRadius":0,"mode":"push","borderSize":0,"minWidth":0,"shadow":false,"minHeight":0},{"initialPosition":{"yaw":118.56,"pitch":-70.33,"class":"PanoramaCameraPosition"},"automaticZoomSpeed":10,"class":"PanoramaCamera","hoverFactor":0,"id":"panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_camera"},{"initialPosition":{"yaw":-11.44,"pitch":-55.09,"class":"PanoramaCameraPosition"},"automaticZoomSpeed":10,"class":"PanoramaCamera","initialSequence":"this.sequence_F35A0BD4_F957_CBEA_41E8_1FDDB3630D5D","hoverFactor":0,"id":"panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_camera"},{"class":"Container","data":{"name":"Center"},"gap":0,"backgroundOpacity":0,"paddingTop":0,"paddingLeft":0,"paddingBottom":0,"propagateClick":false,"scrollBarMargin":2,"id":"Container_129084CF_1C83_AF18_418C_2D8031993BE6","horizontalAlign":"center","verticalAlign":"middle","overflow":"scroll","top":"0%","scrollBarOpacity":0.5,"contentOpaque":false,"paddingRight":0,"toolTipHorizontalAlign":"center","layout":"horizontal","height":"100%","scrollBarWidth":10,"scrollBarColor":"#000000","borderRadius":0,"scrollBarVisible":"rollOver","left":"25%","borderSize":0,"right":"25%","minWidth":1,"shadow":false,"minHeight":1},{"thumbnailUrl":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_t.jpg","id":"panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A","hfovMax":130,"class":"Panorama","hfov":360,"hfovMin":"120%","label":trans('panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A.label'),"frames":[{"cube":{"levels":[{"width":15360,"rowCount":5,"colCount":30,"class":"TiledImageResourceLevel","height":2560,"tags":"ondemand","url":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_0/{face}/0/{row}_{column}.jpg"},{"width":9216,"rowCount":3,"colCount":18,"class":"TiledImageResourceLevel","height":1536,"tags":"ondemand","url":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_0/{face}/1/{row}_{column}.jpg"},{"width":6144,"rowCount":2,"colCount":12,"class":"TiledImageResourceLevel","height":1024,"tags":"ondemand","url":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_0/{face}/2/{row}_{column}.jpg"},{"width":3072,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":512,"tags":["ondemand","preload"],"url":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_0/{face}/3/{row}_{column}.jpg"},{"width":12288,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":2048,"tags":"mobilevr2gen","url":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_0/{face}/vr2gen/0.jpg"}],"class":"ImageResource"},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_t.jpg"}],"partial":false,"pitch":0,"data":{"label":"LARANJA COM PIMENTA"},"vfov":180},{"easing":"linear","duration":100,"class":"FadeOutEffect","id":"effect_307F1ACA_231D_F4CC_41B6_DE1D97EDB043"},{"items":[{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_camera","media":"this.panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_camera","media":"this.panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 2)"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_camera","media":"this.panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 2, 3)"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_camera","media":"this.panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 3, 0)","end":"this.trigger('tourEnded')"}],"class":"PlayList","id":"mainPlayList"},{"thumbnailUrl":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_t.jpg","id":"panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678","hfovMax":130,"class":"Panorama","hfov":360,"hfovMin":"120%","label":trans('panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678.label'),"frames":[{"cube":{"levels":[{"width":15360,"rowCount":5,"colCount":30,"class":"TiledImageResourceLevel","height":2560,"tags":"ondemand","url":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_0/{face}/0/{row}_{column}.jpg"},{"width":9216,"rowCount":3,"colCount":18,"class":"TiledImageResourceLevel","height":1536,"tags":"ondemand","url":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_0/{face}/1/{row}_{column}.jpg"},{"width":6144,"rowCount":2,"colCount":12,"class":"TiledImageResourceLevel","height":1024,"tags":"ondemand","url":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_0/{face}/2/{row}_{column}.jpg"},{"width":3072,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":512,"tags":["ondemand","preload"],"url":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_0/{face}/3/{row}_{column}.jpg"},{"width":12288,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":2048,"tags":"mobilevr2gen","url":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_0/{face}/vr2gen/0.jpg"}],"class":"ImageResource"},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_t.jpg"}],"partial":false,"pitch":0,"data":{"label":"LARANJA PURA"},"vfov":180},{"class":"Image","data":{"name":"Image4471"},"backgroundOpacity":0,"width":"8.141%","paddingTop":0,"url":"skin/Image_F6261272_F954_F4A9_41E9_87D1D22E6B6F.png","paddingLeft":0,"horizontalAlign":"center","paddingBottom":0,"propagateClick":false,"id":"Image_F6261272_F954_F4A9_41E9_87D1D22E6B6F","verticalAlign":"middle","bottom":"33.18%","height":"12.885%","paddingRight":0,"toolTipHorizontalAlign":"center","borderRadius":0,"borderSize":0,"minWidth":1,"shadow":false,"minHeight":1,"right":"18.95%","scaleMode":"fit_inside"},{"backgroundColorRatios":[0],"rollOverItemLabelFontColor":"#FFFFFF","class":"ThumbnailList","data":{"name":"THUMBNAIL LIST"},"itemThumbnailHeight":70,"selectedItemBackgroundColorRatios":[0],"backgroundOpacity":0.9,"itemLabelFontFamily":"Arial","paddingLeft":14,"playList":"this.ThumbnailList_0CDB6BB1_1C82_7909_41B3_97C8C377A839_playlist","id":"ThumbnailList_0CDB6BB1_1C82_7909_41B3_97C8C377A839","itemThumbnailWidth":120,"selectedItemBackgroundOpacity":0.9,"paddingRight":14,"itemHorizontalAlign":"center","itemPaddingTop":3,"selectedItemLabelFontColor":"#FFFFFF","toolTipHorizontalAlign":"center","itemBackgroundColor":[],"layout":"horizontal","scrollBarWidth":5,"backgroundColor":["#534741"],"selectedItemBackgroundColor":["#534741"],"rollOverItemBackgroundOpacity":0,"itemBackgroundColorRatios":[],"maxWidth":800,"selectedItemBorderColor":"#FFFFFF","itemThumbnailBorderRadius":0,"itemPaddingBottom":3,"borderSize":0,"itemLabelGap":8,"minWidth":20,"minHeight":20,"itemVerticalAlign":"middle","itemLabelTextDecoration":"none","gap":10,"backgroundColorDirection":"vertical","itemLabelPosition":"bottom","rollOverItemLabelFontWeight":"normal","itemMode":"normal","itemLabelFontColor":"#999999","paddingTop":10,"itemLabelHorizontalAlign":"center","scrollBarMargin":0,"paddingBottom":0,"propagateClick":false,"horizontalAlign":"left","itemBorderRadius":0,"itemOpacity":1,"itemPaddingRight":3,"itemBackgroundOpacity":0,"itemThumbnailShadow":false,"verticalAlign":"top","bottom":70,"itemPaddingLeft":3,"itemLabelFontWeight":"normal","itemThumbnailScaleMode":"fit_outside","itemLabelFontSize":"12px","scrollBarOpacity":0,"itemBackgroundColorDirection":"vertical","scrollBarColor":"#FFFFFF","scrollBarVisible":"rollOver","borderRadius":0,"itemThumbnailOpacity":1,"selectedItemBorderSize":2,"selectedItemLabelFontWeight":"bold","left":"1%","right":"1%","shadow":false,"itemLabelFontStyle":"normal"},{"class":"Container","data":{"name":"Right"},"gap":0,"backgroundOpacity":0,"width":"30%","children":["this.IconButton_128B7B91_1C86_7909_41B8_9320D8E0D421"],"paddingTop":0,"paddingLeft":0,"scrollBarMargin":2,"paddingBottom":0,"propagateClick":false,"horizontalAlign":"right","id":"Container_12A55BC8_1C86_7918_419A_38D3F8B9FF36","overflow":"scroll","verticalAlign":"middle","top":"0%","scrollBarOpacity":0.5,"contentOpaque":false,"paddingRight":10,"toolTipHorizontalAlign":"center","layout":"horizontal","height":"100%","scrollBarWidth":10,"scrollBarColor":"#000000","borderRadius":0,"scrollBarVisible":"rollOver","borderSize":0,"right":"0%","minWidth":1,"shadow":false,"minHeight":1},{"viewerArea":"this.MainViewer","mouseControlMode":"drag_rotation","displayPlaybackBar":true,"surfaceSelectionEnabled":false,"touchControlMode":"drag_rotation","arrowKeysAction":"translate","zoomEnabled":true,"gyroscopeVerticalDraggingEnabled":true,"aaEnabled":true,"class":"PanoramaPlayer","id":"MainViewerPanoramaPlayer"},{"data":{"label":"Claim To Fame - The Grey Room _ Clark Sims"},"loop":false,"audio":{"class":"AudioResource","mp3Url":"media/audio_EAE2CBB8_F975_CB9A_41E2_F284A6068F06.mp3","oggUrl":"media/audio_EAE2CBB8_F975_CB9A_41E2_F284A6068F06.ogg"},"autoplay":true,"class":"MediaAudio","id":"audio_EAE2CBB8_F975_CB9A_41E2_F284A6068F06"},{"shadow":false,"playbackBarHeadShadowOpacity":0.7,"class":"ViewerArea","subtitlesVerticalAlign":"bottom","toolTipFontFamily":"Arial","playbackBarHeadBorderSize":0,"displayTooltipInSurfaceSelection":true,"vrPointerColor":"#FFFFFF","toolTipBorderRadius":3,"width":"100%","toolTipShadowOpacity":1,"data":{"name":"Main Viewer"},"playbackBarProgressBackgroundColorRatios":[0],"paddingLeft":0,"playbackBarProgressBackgroundColorDirection":"vertical","id":"MainViewer","playbackBarBackgroundColor":["#FFFFFF"],"playbackBarBorderColor":"#FFFFFF","playbackBarHeadBorderColor":"#000000","toolTipBackgroundColor":"#F6F6F6","progressBackgroundColorRatios":[0],"playbackBarBorderSize":0,"toolTipFontSize":"1.11vmin","subtitlesFontWeight":"normal","paddingRight":0,"toolTipTextShadowColor":"#000000","progressRight":0,"subtitlesFontFamily":"Arial","toolTipBorderColor":"#767676","playbackBarOpacity":1,"transitionMode":"blending","progressBarBackgroundColorDirection":"vertical","progressOpacity":1,"translationTransitionDuration":1000,"progressBarBorderColor":"#000000","toolTipHorizontalAlign":"center","playbackBarBackgroundColorDirection":"vertical","progressBarBackgroundColorRatios":[0],"subtitlesTop":0,"progressBackgroundColorDirection":"vertical","playbackBarHeadShadow":true,"subtitlesGap":0,"playbackBarRight":0,"subtitlesTextShadowColor":"#000000","playbackBarHeadBackgroundColorDirection":"vertical","subtitlesFontSize":"3vmin","toolTipShadowVerticalLength":0,"toolTipPaddingLeft":6,"playbackBarHeadBackgroundColor":["#111111","#666666"],"displayTooltipInTouchScreens":true,"subtitlesFontColor":"#FFFFFF","progressBarBackgroundColor":["#3399FF"],"playbackBarHeight":10,"progressBackgroundOpacity":1,"progressBorderColor":"#000000","doubleClickAction":"toggle_fullscreen","subtitlesBackgroundOpacity":0.2,"subtitlesPaddingLeft":5,"progressBackgroundColor":["#FFFFFF"],"playbackBarBorderRadius":0,"progressBarOpacity":1,"playbackBarProgressBorderColor":"#000000","progressBottom":0,"subtitlesHorizontalAlign":"center","borderSize":0,"playbackBarBackgroundOpacity":1,"subtitlesBorderColor":"#FFFFFF","minWidth":100,"toolTipPaddingRight":6,"minHeight":50,"subtitlesPaddingBottom":5,"toolTipTextShadowOpacity":0,"subtitlesTextDecoration":"none","progressHeight":10,"toolTipFontStyle":"normal","playbackBarHeadShadowHorizontalLength":0,"height":"100%","progressBarBorderRadius":0,"toolTipShadowSpread":0,"paddingTop":0,"playbackBarHeadOpacity":1,"transitionDuration":500,"toolTipFontColor":"#606060","toolTipTextShadowBlurRadius":3,"subtitlesTextShadowBlurRadius":0,"paddingBottom":0,"propagateClick":false,"firstTransitionDuration":0,"toolTipPaddingBottom":4,"progressBorderRadius":0,"subtitlesOpacity":1,"progressBarBorderSize":0,"progressBorderSize":0,"playbackBarProgressBackgroundColor":["#3399FF"],"playbackBarLeft":0,"playbackBarHeadHeight":15,"playbackBarHeadBackgroundColorRatios":[0,1],"toolTipFontWeight":"normal","surfaceReticleColor":"#FFFFFF","vrPointerSelectionTime":2000,"subtitlesBorderSize":0,"playbackBarProgressBorderRadius":0,"playbackBarHeadShadowColor":"#000000","subtitlesTextShadowHorizontalLength":1,"progressLeft":0,"toolTipShadowColor":"#333333","surfaceReticleSelectionColor":"#FFFFFF","subtitlesBottom":50,"vrPointerSelectionColor":"#FF6600","subtitlesPaddingRight":5,"playbackBarHeadBorderRadius":0,"subtitlesShadow":false,"toolTipPaddingTop":4,"toolTipBorderSize":1,"toolTipDisplayTime":600,"surfaceReticleSelectionOpacity":1,"subtitlesTextShadowOpacity":1,"surfaceReticleOpacity":0.6,"toolTipOpacity":1,"playbackBarHeadShadowBlurRadius":3,"subtitlesBackgroundColor":"#000000","playbackBarHeadShadowVerticalLength":0,"borderRadius":0,"playbackBarProgressOpacity":1,"toolTipShadowHorizontalLength":0,"toolTipShadowBlurRadius":3,"subtitlesPaddingTop":5,"playbackBarBottom":5,"subtitlesEnabled":true,"playbackBarHeadWidth":6,"subtitlesTextShadowVerticalLength":1,"playbackBarProgressBorderSize":0},{"class":"IconButton","data":{"name":"-next"},"width":92,"visible":false,"backgroundOpacity":0,"cursor":"hand","paddingTop":0,"paddingLeft":0,"horizontalAlign":"center","propagateClick":false,"transparencyActive":true,"paddingBottom":0,"id":"IconButton_3BF02F26_1C9E_990B_419B_60D4788D76C9","verticalAlign":"middle","bottom":"35%","top":"35%","toolTipHorizontalAlign":"center","iconURL":"skin/IconButton_3BF02F26_1C9E_990B_419B_60D4788D76C9.png","click":"this.loadFromCurrentMediaPlayList(this.mainPlayList, 1, true)","maxHeight":46,"maxWidth":46,"paddingRight":0,"borderRadius":0,"mode":"push","borderSize":0,"minWidth":1,"shadow":false,"minHeight":1,"right":"1%"},{"thumbnailUrl":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_t.jpg","id":"panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139","hfovMax":130,"class":"Panorama","hfov":360,"hfovMin":"120%","label":trans('panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139.label'),"frames":[{"cube":{"levels":[{"width":15360,"rowCount":5,"colCount":30,"class":"TiledImageResourceLevel","height":2560,"tags":"ondemand","url":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_0/{face}/0/{row}_{column}.jpg"},{"width":9216,"rowCount":3,"colCount":18,"class":"TiledImageResourceLevel","height":1536,"tags":"ondemand","url":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_0/{face}/1/{row}_{column}.jpg"},{"width":6144,"rowCount":2,"colCount":12,"class":"TiledImageResourceLevel","height":1024,"tags":"ondemand","url":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_0/{face}/2/{row}_{column}.jpg"},{"width":3072,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":512,"tags":["ondemand","preload"],"url":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_0/{face}/3/{row}_{column}.jpg"},{"width":12288,"rowCount":1,"colCount":6,"class":"TiledImageResourceLevel","height":2048,"tags":"mobilevr2gen","url":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_0/{face}/vr2gen/0.jpg"}],"class":"ImageResource"},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_t.jpg"}],"partial":false,"pitch":0,"data":{"label":"PRATO DE LARANJA 1"},"vfov":180},{"items":[{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_camera","class":"PanoramaPlayListItem","media":"this.panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE_camera","class":"PanoramaPlayListItem","media":"this.panorama_F0A2E88D_F957_547B_41C9_BBEF9E4734DE"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A_camera","class":"PanoramaPlayListItem","media":"this.panorama_F0A62493_F957_3C6E_41E2_C440C34C0B2A"},{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678_camera","class":"PanoramaPlayListItem","media":"this.panorama_F0A6604C_F957_D4F9_41E0_8BDCF5CCD678"}],"class":"PlayList","id":"ThumbnailList_0CDB6BB1_1C82_7909_41B3_97C8C377A839_playlist"},{"initialPosition":{"yaw":-1.85,"pitch":-48.28,"class":"PanoramaCameraPosition"},"automaticZoomSpeed":10,"hoverFactor":0,"class":"PanoramaCamera","displayOriginPosition":{"stereographicFactor":0,"hfov":165,"yaw":-1.85,"pitch":-90,"class":"RotationalCameraDisplayPosition"},"initialSequence":"this.sequence_F35EFBD4_F957_CBEA_41C1_E9A8F04E2212","displayMovements":[{"easing":"linear","duration":800,"class":"TargetRotationalCameraDisplayMovement"},{"easing":"cubic_in_out","targetPitch":-48.28,"duration":2800,"class":"TargetRotationalCameraDisplayMovement","targetStereographicFactor":0}],"id":"panorama_F3BDA67C_F957_7C9A_41D7_96EE5B60D139_camera"},{"backgroundColorRatios":[0],"class":"Container","data":{"name":"SETTINGS"},"gap":10,"backgroundColorDirection":"vertical","minHeight":1,"backgroundOpacity":0.9,"paddingTop":0,"paddingLeft":0,"paddingBottom":0,"propagateClick":false,"scrollBarMargin":2,"id":"Container_10BF264C_1C81_AB18_418E_C228A2BBA487","horizontalAlign":"left","children":["this.Container_1185BA07_1C82_BB09_4190_3425ACEF39CF","this.Container_12A55BC8_1C86_7918_419A_38D3F8B9FF36","this.Container_129084CF_1C83_AF18_418C_2D8031993BE6"],"verticalAlign":"top","bottom":20,"overflow":"scroll","scrollBarOpacity":0.5,"height":50,"paddingRight":0,"toolTipHorizontalAlign":"center","layout":"absolute","contentOpaque":false,"scrollBarWidth":10,"backgroundColor":["#534741"],"scrollBarColor":"#000000","scrollBarVisible":"rollOver","maxWidth":800,"left":"1%","borderRadius":0,"borderSize":0,"minWidth":1,"shadow":false,"right":"1%"},{"class":"Container","gap":0,"backgroundOpacity":0,"width":"30%","children":["this.IconButton_11F8C692_1C82_6B0B_41B2_28931AB2B43D"],"paddingTop":0,"paddingLeft":10,"scrollBarMargin":2,"paddingBottom":0,"propagateClick":false,"horizontalAlign":"left","id":"Container_1185BA07_1C82_BB09_4190_3425ACEF39CF","overflow":"scroll","verticalAlign":"middle","top":"0%","scrollBarOpacity":0.5,"contentOpaque":false,"paddingRight":0,"toolTipHorizontalAlign":"center","layout":"horizontal","height":"100%","scrollBarWidth":10,"scrollBarColor":"#000000","scrollBarVisible":"rollOver","borderRadius":0,"left":"0%","borderSize":0,"minWidth":1,"shadow":false,"minHeight":1,"data":{"name":"Left"}},{"class":"PanoramaCameraSequence","movements":[{"easing":"cubic_in","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"easing":"linear","yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"easing":"cubic_out","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"restartMovementOnUserInteraction":false,"id":"sequence_F35A6BD4_F957_CBEA_41E2_7DED9F1F1C8C"},{"class":"PanoramaCameraSequence","movements":[{"easing":"cubic_in","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"easing":"linear","yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"easing":"cubic_out","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"restartMovementOnUserInteraction":false,"id":"sequence_F35A0BD4_F957_CBEA_41E8_1FDDB3630D5D"},{"class":"PanoramaCameraSequence","movements":[{"easing":"cubic_in","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"easing":"linear","yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"easing":"cubic_out","yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"restartMovementOnUserInteraction":false,"id":"sequence_F35EFBD4_F957_CBEA_41C1_E9A8F04E2212"}],"class":"Player","left":447.3,"gap":10,"backgroundColorDirection":"vertical","mediaActivationMode":"window","width":"100%","backgroundOpacity":1,"vrPolyfillScale":0.5,"paddingTop":0,"paddingLeft":0,"mouseWheelEnabled":true,"paddingBottom":0,"propagateClick":false,"scrollBarMargin":2,"defaultVRPointer":"laser","id":"rootPlayer","horizontalAlign":"left","scripts":{"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"setMapLocation":TDV.Tour.Script.setMapLocation,"translate":TDV.Tour.Script.translate,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"initQuiz":TDV.Tour.Script.initQuiz,"getKey":TDV.Tour.Script.getKey,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"initAnalytics":TDV.Tour.Script.initAnalytics,"existsKey":TDV.Tour.Script.existsKey,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"openLink":TDV.Tour.Script.openLink,"showPopupImage":TDV.Tour.Script.showPopupImage,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"clone":TDV.Tour.Script.clone,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"init":TDV.Tour.Script.init,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"downloadFile":TDV.Tour.Script.downloadFile,"quizShowScore":TDV.Tour.Script.quizShowScore,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"textToSpeech":TDV.Tour.Script.textToSpeech,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"shareSocial":TDV.Tour.Script.shareSocial,"registerKey":TDV.Tour.Script.registerKey,"getMainViewer":TDV.Tour.Script.getMainViewer,"historyGoForward":TDV.Tour.Script.historyGoForward,"resumePlayers":TDV.Tour.Script.resumePlayers,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"cloneCamera":TDV.Tour.Script.cloneCamera,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"showWindow":TDV.Tour.Script.showWindow,"getMediaByName":TDV.Tour.Script.getMediaByName,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"unregisterKey":TDV.Tour.Script.unregisterKey,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"getComponentByName":TDV.Tour.Script.getComponentByName,"historyGoBack":TDV.Tour.Script.historyGoBack,"playAudioList":TDV.Tour.Script.playAudioList,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"getOverlays":TDV.Tour.Script.getOverlays,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"setLocale":TDV.Tour.Script.setLocale,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"isPanorama":TDV.Tour.Script.isPanorama,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"getPixels":TDV.Tour.Script.getPixels,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"mixObject":TDV.Tour.Script.mixObject,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"setValue":TDV.Tour.Script.setValue,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"quizFinish":TDV.Tour.Script.quizFinish,"quizStart":TDV.Tour.Script.quizStart},"mobileMipmappingEnabled":false,"verticalAlign":"top","overflow":"hidden","children":["this.MainViewer","this.Container_10BF264C_1C81_AB18_418E_C228A2BBA487","this.ThumbnailList_0CDB6BB1_1C82_7909_41B3_97C8C377A839","this.IconButton_069AFCF9_1C9E_98F8_41AA_EDF2EF9939E8","this.IconButton_3BD6FE66_1C9E_9B08_41AE_65363919CAD0","this.IconButton_3BF02F26_1C9E_990B_419B_60D4788D76C9","this.Image_F6261272_F954_F4A9_41E9_87D1D22E6B6F"],"scrollBarOpacity":0.5,"height":"100%","paddingRight":0,"toolTipHorizontalAlign":"center","layout":"absolute","contentOpaque":false,"scrollBarWidth":10,"backgroundColor":["#FFFFFF"],"scrollBarColor":"#000000","backgroundPreloadEnabled":true,"scrollBarVisible":"rollOver","borderRadius":0,"start":"this.playAudioList([this.audio_EAE2CBB8_F975_CB9A_41E2_F284A6068F06], true); this.init(); this.syncPlaylists([this.mainPlayList,this.ThumbnailList_0CDB6BB1_1C82_7909_41B3_97C8C377A839_playlist])","downloadEnabled":false,"borderSize":0,"desktopMipmappingEnabled":false,"minWidth":20,"shadow":false,"minHeight":20,"data":{"name":"Player486","defaultLocale":"pt","locales":{"pt":"locale/pt.txt"},"initialScale":0.5,"textToSpeechConfig":{"stopBackgroundAudio":false,"volume":1,"speechOnInfoWindow":false,"speechOnTooltip":false,"speechOnQuizQuestion":false,"pitch":1,"rate":1}}};
    if (d['data'] == undefined)
        d['data'] = {};
    d['data']['translateObjs'] = c;
    d['data']['history'] = {};
    d['scripts']['createQuizConfig'] = createQuizConfig;
    TDV['PlayerAPI']['defineScript'](d);
}());
//# sourceMappingURL=http://localhost:9000/script_device_v2021.2.3.js.map
//Generated with v2021.2.3, Mon Mar 16 2026