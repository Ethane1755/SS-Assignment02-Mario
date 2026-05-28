
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/Scripts/BrickBlock');
require('./assets/Scripts/Coin');
require('./assets/Scripts/EndScene');
require('./assets/Scripts/Enemy');
require('./assets/Scripts/FlowerEnemy');
require('./assets/Scripts/GameMgr');
require('./assets/Scripts/Mushroom');
require('./assets/Scripts/Platform');
require('./assets/Scripts/Player');
require('./assets/Scripts/QuestionBlock');
require('./assets/Scripts/Star');
require('./assets/Scripts/StartScene');
require('./assets/Scripts/StartupMgr');
require('./assets/migration/use_reversed_rotateTo');

                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();