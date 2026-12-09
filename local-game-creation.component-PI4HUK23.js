import {
  PickGameComponent
} from "./chunk-FTLHD5NN.js";
import "./chunk-G3TK4PT3.js";
import "./chunk-F6R3OGG4.js";
import {
  Router
} from "./chunk-D7BWWCRQ.js";
import "./chunk-XJZPKTRL.js";
import "./chunk-AH44PEYD.js";
import "./chunk-FXXGBQ3K.js";
import {
  ChangeDetectionStrategy,
  Component,
  __async,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener
} from "./chunk-H3STCWWS.js";

// src/app/components/normal-component/local-game-creation/local-game-creation.component.ts
var LocalGameCreationComponent = class _LocalGameCreationComponent {
  router = inject(Router);
  pickGame(pickedGame) {
    return __async(this, null, function* () {
      yield this.router.navigate(["/local", pickedGame, "config"]);
    });
  }
  static \u0275fac = function LocalGameCreationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocalGameCreationComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocalGameCreationComponent, selectors: [["app-local-game-creation"]], decls: 1, vars: 0, consts: [[3, "pickGame"]], template: function LocalGameCreationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "app-pick-game", 0);
      \u0275\u0275listener("pickGame", function LocalGameCreationComponent_Template_app_pick_game_pickGame_0_listener($event) {
        return ctx.pickGame($event);
      });
      \u0275\u0275elementEnd();
    }
  }, dependencies: [PickGameComponent], encapsulation: 2, changeDetection: 1 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocalGameCreationComponent, [{
    type: Component,
    args: [{ selector: "app-local-game-creation", changeDetection: ChangeDetectionStrategy.Eager, imports: [PickGameComponent], template: '<app-pick-game (pickGame)="pickGame($event)"></app-pick-game>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocalGameCreationComponent, { className: "LocalGameCreationComponent", filePath: "src/app/components/normal-component/local-game-creation/local-game-creation.component.ts", lineNumber: 12 });
})();
export {
  LocalGameCreationComponent
};
//# debugId=f59c2abe-1659-54d6-bdcb-8fa1e7d964ee
//# sourceMappingURL=local-game-creation.component-PI4HUK23.js.map
