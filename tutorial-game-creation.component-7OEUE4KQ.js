import {
  PickGameComponent
} from "./chunk-PSN5SOYQ.js";
import "./chunk-GVVIO6AR.js";
import "./chunk-MT6JVKBW.js";
import {
  Router
} from "./chunk-D7BWWCRQ.js";
import "./chunk-XJZPKTRL.js";
import "./chunk-CJTNQTRO.js";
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

// src/app/components/normal-component/tutorial-game-creation/tutorial-game-creation.component.ts
var TutorialGameCreationComponent = class _TutorialGameCreationComponent {
  router = inject(Router);
  pickGame(pickedGame) {
    return __async(this, null, function* () {
      yield this.router.navigate(["/tutorial/", pickedGame]);
    });
  }
  static \u0275fac = function TutorialGameCreationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TutorialGameCreationComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TutorialGameCreationComponent, selectors: [["app-tutorial-game-creation"]], decls: 1, vars: 0, consts: [[3, "pickGame"]], template: function TutorialGameCreationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "app-pick-game", 0);
      \u0275\u0275listener("pickGame", function TutorialGameCreationComponent_Template_app_pick_game_pickGame_0_listener($event) {
        return ctx.pickGame($event);
      });
      \u0275\u0275elementEnd();
    }
  }, dependencies: [PickGameComponent], encapsulation: 2, changeDetection: 1 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TutorialGameCreationComponent, [{
    type: Component,
    args: [{ selector: "app-tutorial-game-creation", changeDetection: ChangeDetectionStrategy.Eager, imports: [PickGameComponent], template: '<app-pick-game (pickGame)="pickGame($event)"></app-pick-game>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TutorialGameCreationComponent, { className: "TutorialGameCreationComponent", filePath: "src/app/components/normal-component/tutorial-game-creation/tutorial-game-creation.component.ts", lineNumber: 12 });
})();
export {
  TutorialGameCreationComponent
};
//# debugId=e7b7e9a4-d7dc-5ea0-940c-aeec3d74a73c
//# sourceMappingURL=tutorial-game-creation.component-7OEUE4KQ.js.map
