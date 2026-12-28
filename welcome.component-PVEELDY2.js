import {
  PickGameComponent
} from "./chunk-GIZVOCIC.js";
import {
  CurrentGameService
} from "./chunk-PRZCHP65.js";
import "./chunk-CGZ2D5UM.js";
import {
  GameInfo,
  MessageDisplayer
} from "./chunk-CEVBDYZ7.js";
import {
  ThemeService
} from "./chunk-YMQQNPD7.js";
import {
  FaIconComponent,
  faBookOpen,
  faDesktop,
  faNetworkWired
} from "./chunk-W44JLNZE.js";
import {
  Router,
  RouterLink
} from "./chunk-D7BWWCRQ.js";
import "./chunk-XJZPKTRL.js";
import "./chunk-P7UK5TQJ.js";
import {
  MGPOptional
} from "./chunk-XTCD2FUN.js";
import "./chunk-FXXGBQ3K.js";
import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  __async,
  inject,
  setClassMetadata,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵi18n,
  ɵɵi18nEnd,
  ɵɵi18nStart,
  ɵɵinterpolate2,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-H3STCWWS.js";

// src/app/components/normal-component/welcome/welcome.component.ts
var _c0 = ["gameInfoModal"];
function WelcomeComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dialog", 30, 0);
    \u0275\u0275listener("cancel", function WelcomeComponent_Conditional_30_Template_dialog_cancel_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelInfo($event));
    });
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275listener("click", function WelcomeComponent_Conditional_30_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeInfo());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 32)(4, "header", 33)(5, "p", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 35);
    \u0275\u0275listener("click", function WelcomeComponent_Conditional_30_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeInfo());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "section", 36)(9, "div", 37)(10, "div", 38)(11, "p", 39);
    \u0275\u0275element(12, "img", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 17)(14, "div", 22);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 37)(17, "div", 38)(18, "button", 41);
    \u0275\u0275listener("click", function WelcomeComponent_Conditional_30_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createGame(ctx_r1.gameInfoDetails.get().urlName));
    });
    \u0275\u0275element(19, "fa-icon", 42);
    \u0275\u0275text(20, "\xA0 ");
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275i18n(22, 9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 38)(24, "button", 43);
    \u0275\u0275listener("click", function WelcomeComponent_Conditional_30_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createLocalGame(ctx_r1.gameInfoDetails.get().urlName));
    });
    \u0275\u0275element(25, "fa-icon", 42);
    \u0275\u0275text(26, "\xA0 ");
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275i18n(28, 10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 38)(30, "button", 44);
    \u0275\u0275listener("click", function WelcomeComponent_Conditional_30_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createTutorial(ctx_r1.gameInfoDetails.get().urlName));
    });
    \u0275\u0275element(31, "fa-icon", 42);
    \u0275\u0275text(32, "\xA0 ");
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275i18n(34, 11);
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.gameInfoDetails.get().name);
    \u0275\u0275advance(6);
    \u0275\u0275property("src", \u0275\u0275interpolate2("assets/images/", ctx_r1.theme, "/", ctx_r1.gameInfoDetails.get().urlName, ".png"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.gameInfoDetails.get().description, " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("icon", ctx_r1.iconOnlineGame);
    \u0275\u0275advance(6);
    \u0275\u0275property("icon", ctx_r1.iconLocalGame);
    \u0275\u0275advance(6);
    \u0275\u0275property("icon", ctx_r1.iconTutorial);
  }
}
var WelcomeComponent = class _WelcomeComponent {
  router = inject(Router);
  messageDisplayer = inject(MessageDisplayer);
  currentGameService = inject(CurrentGameService);
  numberOfColumns = 5;
  games = [];
  theme;
  iconOnlineGame = faNetworkWired;
  iconLocalGame = faDesktop;
  iconTutorial = faBookOpen;
  gameInfoDetails = MGPOptional.empty();
  gameInfoDialog = viewChild(
    "gameInfoModal",
    ...ngDevMode ? [{ debugName: "gameInfoDialog" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.theme = inject(ThemeService).getTheme();
    const allGames = GameInfo.getAllGames();
    let column = 0;
    for (let i = 0; i < allGames.length; i++) {
      if (i < this.numberOfColumns) {
        this.games.push([]);
      }
      this.games[column].push(allGames[i]);
      column = (column + 1) % this.numberOfColumns;
    }
  }
  createGame(game) {
    return __async(this, null, function* () {
      const canCreateGame = this.currentGameService.canUserCreate();
      if (canCreateGame.isSuccess()) {
        if (game == null) {
          return this.router.navigate(["/play"]);
        } else {
          return this.router.navigate(["/play", game]);
        }
      } else {
        this.messageDisplayer.criticalMessage(canCreateGame.getReason());
        return false;
      }
    });
  }
  createLocalGame(game) {
    return __async(this, null, function* () {
      return this.router.navigate(["/local", game, "config"]);
    });
  }
  createTutorial(game) {
    return this.router.navigate(["/tutorial", game]);
  }
  pickGame(game) {
    this.gameInfoDetails = GameInfo.getByUrlName(game);
  }
  ngAfterViewChecked() {
    const dialog = this.gameInfoDialog()?.nativeElement;
    if (dialog != null && dialog.open === false) {
      dialog.showModal();
    }
  }
  cancelInfo(event) {
    event.preventDefault();
    this.closeInfo();
  }
  closeInfo() {
    this.gameInfoDialog()?.nativeElement.close();
    this.gameInfoDetails = MGPOptional.empty();
  }
  static \u0275fac = function WelcomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WelcomeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WelcomeComponent, selectors: [["app-welcome"]], viewQuery: function WelcomeComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.gameInfoDialog, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 32, vars: 1, consts: () => {
    let i18n_0;
    if (false) {
      const MSG_EXTERNAL_5723949445116321937$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_0 = (
        /* @ts-ignore */
        goog.getMsg("EveryBoard")
      );
      i18n_0 = MSG_EXTERNAL_5723949445116321937$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_0;
    } else {
      i18n_0 = $localize`EveryBoard`;
    }
    let i18n_1;
    if (false) {
      const MSG_EXTERNAL_3969439762814028035$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_1 = (
        /* @ts-ignore */
        goog.getMsg("EveryBoard is a website to play and learn the rules of various abstract strategy games with perfect information.{$lineBreak} Such games are games that do not include any randomness, agility, or hidden information. These games are played by two players, turn by turn.", { "lineBreak": "\uFFFD#6\uFFFD\uFFFD/#6\uFFFD" }, { original_code: { "lineBreak": "<br/>" } })
      );
      i18n_1 = MSG_EXTERNAL_3969439762814028035$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_1;
    } else {
      i18n_1 = $localize`EveryBoard is a website to play and learn the rules of various abstract strategy games with perfect information.${"\uFFFD#6\uFFFD\uFFFD/#6\uFFFD"}:LINE_BREAK: Such games are games that do not include any randomness, agility, or hidden information. These games are played by two players, turn by turn.`;
    }
    let i18n_2;
    if (false) {
      const MSG_EXTERNAL_6017042194813294080$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_2 = (
        /* @ts-ignore */
        goog.getMsg("Play online")
      );
      i18n_2 = MSG_EXTERNAL_6017042194813294080$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_2;
    } else {
      i18n_2 = $localize`Play online`;
    }
    let i18n_3;
    if (false) {
      const MSG_EXTERNAL_2009811124619716606$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_3 = (
        /* @ts-ignore */
        goog.getMsg("Create an online game")
      );
      i18n_3 = MSG_EXTERNAL_2009811124619716606$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_3;
    } else {
      i18n_3 = $localize`Create an online game`;
    }
    let i18n_4;
    if (false) {
      const MSG_EXTERNAL_7868391487776969346$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_4 = (
        /* @ts-ignore */
        goog.getMsg("See all online games")
      );
      i18n_4 = MSG_EXTERNAL_7868391487776969346$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_4;
    } else {
      i18n_4 = $localize`See all online games`;
    }
    let i18n_5;
    if (false) {
      const MSG_EXTERNAL_2615338817912103674$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_5 = (
        /* @ts-ignore */
        goog.getMsg("Play offline")
      );
      i18n_5 = MSG_EXTERNAL_2615338817912103674$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_5;
    } else {
      i18n_5 = $localize`Play offline`;
    }
    let i18n_6;
    if (false) {
      const MSG_EXTERNAL_8564202903947049539$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_6 = (
        /* @ts-ignore */
        goog.getMsg("Play")
      );
      i18n_6 = MSG_EXTERNAL_8564202903947049539$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_6;
    } else {
      i18n_6 = $localize`Play`;
    }
    let i18n_7;
    if (false) {
      const MSG_EXTERNAL_6899134966533859260$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_7 = (
        /* @ts-ignore */
        goog.getMsg("Learn")
      );
      i18n_7 = MSG_EXTERNAL_6899134966533859260$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_7;
    } else {
      i18n_7 = $localize`Learn`;
    }
    let i18n_8;
    if (false) {
      const MSG_EXTERNAL_6017042194813294080$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_8 = (
        /* @ts-ignore */
        goog.getMsg("Play online")
      );
      i18n_8 = MSG_EXTERNAL_6017042194813294080$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_8;
    } else {
      i18n_8 = $localize`Play online`;
    }
    let i18n_9;
    if (false) {
      const MSG_EXTERNAL_2615338817912103674$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_9 = (
        /* @ts-ignore */
        goog.getMsg("Play offline")
      );
      i18n_9 = MSG_EXTERNAL_2615338817912103674$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_9;
    } else {
      i18n_9 = $localize`Play offline`;
    }
    let i18n_10;
    if (false) {
      const MSG_EXTERNAL_3468367367164457633$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_10 = (
        /* @ts-ignore */
        goog.getMsg("Learn the rules")
      );
      i18n_10 = MSG_EXTERNAL_3468367367164457633$$SRC_APP_COMPONENTS_NORMAL_COMPONENT_WELCOME_WELCOME_COMPONENT_TS_10;
    } else {
      i18n_10 = $localize`Learn the rules`;
    }
    return [["gameInfoModal", ""], i18n_0, i18n_1, i18n_2, i18n_3, i18n_4, i18n_5, i18n_6, i18n_7, i18n_8, i18n_9, i18n_10, [1, "hero"], [1, "hero-body"], [1, "title"], [1, "subtitle"], [1, "columns", "mb-0"], [1, "column"], [1, "card", "mb-0"], [1, "card-header"], [1, "card-header-title"], [1, "card-content"], [1, "content"], ["id", "createOnlineGame", 1, "button", "is-medium", "is-fullwidth", "is-primary", "mb-1", 3, "click"], ["id", "seeGameList", "routerLink", "/lobby", 1, "button", "is-medium", "is-fullwidth", "is-primary"], [1, "content", "has-text-centered"], ["routerLink", "/local", 1, "button", "is-medium", "is-fullwidth", "is-primary", "mb-1"], ["routerLink", "/tutorial", 1, "button", "is-medium", "is-fullwidth", "is-primary"], ["id", "gameInfoModal", "aria-labelledby", "gameInfoTitle", 1, "modal", "is-active", "m-0", "p-0", "has-text-inherit"], ["id", "foo", 3, "pickGame"], ["id", "gameInfoModal", "aria-labelledby", "gameInfoTitle", 1, "modal", "is-active", "m-0", "p-0", "has-text-inherit", 3, "cancel"], ["id", "modalBackground", 1, "modal-background", 3, "click"], [1, "modal-card"], [1, "modal-card-head", "is-primary"], ["id", "gameInfoTitle", 1, "modal-card-title"], ["id", "closeInfo", "type", "button", "aria-label", "close", 1, "delete", 3, "click"], [1, "modal-card-body"], [1, "columns"], [1, "column", "is-one-third"], [1, "image"], [3, "src"], ["id", "play-online", "type", "button", 1, "button", "is-fullwidth", 3, "click"], [3, "icon"], ["id", "play-offline", "type", "button", 1, "button", "is-fullwidth", 3, "click"], ["id", "play-tutorial", "type", "button", 1, "button", "is-fullwidth", 3, "click"]];
  }, template: function WelcomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 12)(1, "div", 13)(2, "p", 14);
      \u0275\u0275i18n(3, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 15);
      \u0275\u0275i18nStart(5, 2);
      \u0275\u0275element(6, "br");
      \u0275\u0275i18nEnd();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 16)(8, "div", 17)(9, "div", 18)(10, "header", 19)(11, "p", 20);
      \u0275\u0275i18n(12, 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 21)(14, "div", 22)(15, "button", 23);
      \u0275\u0275listener("click", function WelcomeComponent_Template_button_click_15_listener() {
        return ctx.createGame();
      });
      \u0275\u0275i18n(16, 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "button", 24);
      \u0275\u0275i18n(18, 5);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(19, "div", 17)(20, "div", 18)(21, "header", 19)(22, "p", 20);
      \u0275\u0275i18n(23, 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 21)(25, "div", 25)(26, "button", 26);
      \u0275\u0275i18n(27, 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 27);
      \u0275\u0275i18n(29, 8);
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275conditionalCreate(30, WelcomeComponent_Conditional_30_Template, 35, 8, "dialog", 28);
      \u0275\u0275elementStart(31, "app-pick-game", 29);
      \u0275\u0275listener("pickGame", function WelcomeComponent_Template_app_pick_game_pickGame_31_listener($event) {
        return ctx.pickGame($event);
      });
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(30);
      \u0275\u0275conditional(ctx.gameInfoDetails.isPresent() ? 30 : -1);
    }
  }, dependencies: [RouterLink, FaIconComponent, PickGameComponent], styles: ["\ndialog[_ngcontent-%COMP%] {\n  width: auto;\n  max-width: none;\n  height: auto;\n  max-height: none;\n  border: 0;\n  background: transparent;\n}\ndialog[_ngcontent-%COMP%]::backdrop {\n  background: transparent;\n}\n/*# sourceMappingURL=welcome.component.css.map */"], changeDetection: 1 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WelcomeComponent, [{
    type: Component,
    args: [{ selector: "app-welcome", changeDetection: ChangeDetectionStrategy.Eager, imports: [RouterLink, FaIconComponent, PickGameComponent], template: '<section class="hero">\n    <div class="hero-body">\n        <p class="title"\n           i18n>EveryBoard</p>\n        <p class="subtitle"\n           i18n>EveryBoard is a website to play and learn the rules of various abstract strategy games with perfect information.<br/>\n            Such games are games that do not include any randomness, agility, or hidden information.\n            These games are played by two players, turn by turn.</p>\n        </div>\n        <div class="columns mb-0">\n            <div class="column">\n                <div class="card mb-0">\n                    <header class="card-header">\n                        <p class="card-header-title"\n                           i18n>Play online</p>\n                    </header>\n                    <div class="card-content">\n                        <div class="content">\n                            <button id="createOnlineGame"\n                                    (click)="createGame()"\n                                    class="button is-medium is-fullwidth is-primary mb-1"\n                                    i18n>Create an online game</button>\n                            <button id="seeGameList"\n                                    class="button is-medium is-fullwidth is-primary"\n                                    routerLink="/lobby"\n                                    i18n>See all online games</button>\n                        </div>\n                    </div>\n                </div>\n            </div>\n            <div class="column">\n                <div class="card mb-0">\n                    <header class="card-header">\n                        <p class="card-header-title"\n                           i18n>Play offline</p>\n                    </header>\n                    <div class="card-content">\n                        <div class="content has-text-centered">\n                            <button class="button is-medium is-fullwidth is-primary mb-1"\n                                    routerLink="/local"\n                                    i18n>Play</button>\n                            <button class="button is-medium is-fullwidth is-primary"\n                                    routerLink="/tutorial"\n                                    i18n>Learn</button>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        @if (gameInfoDetails.isPresent()) {\n            <dialog #gameInfoModal\n                    id="gameInfoModal"\n                    class="modal is-active m-0 p-0 has-text-inherit"\n                    aria-labelledby="gameInfoTitle"\n                    (cancel)="cancelInfo($event)">\n                <div id="modalBackground"\n                     class="modal-background"\n                     (click)="closeInfo()"></div>\n                <div class="modal-card">\n                    <header class="modal-card-head is-primary">\n                        <p id="gameInfoTitle"\n                           class="modal-card-title">{{ gameInfoDetails.get().name }}</p>\n                        <button id="closeInfo"\n                                type="button"\n                                class="delete"\n                                aria-label="close"\n                                (click)="closeInfo()"></button>\n                    </header>\n                    <section class="modal-card-body">\n                        <div class="columns">\n                            <div class="column is-one-third">\n                                <p class="image"><img src="assets/images/{{ theme }}/{{ gameInfoDetails.get().urlName }}.png"></p>\n                            </div>\n                            <div class="column">\n                                <div class="content">\n                                    {{ gameInfoDetails.get().description }}\n                                </div>\n                            </div>\n                        </div>\n                        <div class="columns">\n                            <div class="column is-one-third">\n                                <button id="play-online"\n                                        type="button"\n                                        class="button is-fullwidth"\n                                        (click)="createGame(gameInfoDetails.get().urlName)">\n                                    <fa-icon [icon]="iconOnlineGame"></fa-icon>&nbsp;\n                                    <span i18n>Play online</span>\n                                </button>\n                            </div>\n                            <div class="column is-one-third">\n                                <button id="play-offline"\n                                        type="button"\n                                        class="button is-fullwidth"\n                                        (click)="createLocalGame(gameInfoDetails.get().urlName)">\n                                    <fa-icon [icon]="iconLocalGame"></fa-icon>&nbsp;\n                                    <span i18n>Play offline</span>\n                                </button>\n                            </div>\n                            <div class="column is-one-third">\n                                <button id="play-tutorial"\n                                        type="button"\n                                        class="button is-fullwidth"\n                                        (click)="createTutorial(gameInfoDetails.get().urlName)">\n                                    <fa-icon [icon]="iconTutorial"></fa-icon>&nbsp;\n                                    <span i18n>Learn the rules</span>\n                                </button>\n                            </div>\n                        </div>\n                    </section>\n                </div>\n            </dialog>\n        }\n\n        <app-pick-game id="foo"\n                       (pickGame)="pickGame($event)"></app-pick-game>\n    </section>\n', styles: ["/* src/app/components/normal-component/welcome/welcome.component.css */\ndialog {\n  width: auto;\n  max-width: none;\n  height: auto;\n  max-height: none;\n  border: 0;\n  background: transparent;\n}\ndialog::backdrop {\n  background: transparent;\n}\n/*# sourceMappingURL=welcome.component.css.map */\n"] }]
  }], () => [], { gameInfoDialog: [{ type: ViewChild, args: ["gameInfoModal", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WelcomeComponent, { className: "WelcomeComponent", filePath: "src/app/components/normal-component/welcome/welcome.component.ts", lineNumber: 23 });
})();
export {
  WelcomeComponent
};
//# debugId=258b7a2e-b8e0-503b-a7c1-fa18728d9f1e
//# sourceMappingURL=welcome.component-PVEELDY2.js.map
