import {
  Directive,
  ElementRef,
  inject,
  setClassMetadata,
  ɵɵdefineDirective
} from "./chunk-H3STCWWS.js";

// src/app/pipes-and-directives/autofocus.directive.ts
var AutofocusDirective = class _AutofocusDirective {
  element = inject(ElementRef);
  ngOnInit() {
    setTimeout(() => {
      this.element.nativeElement.focus();
    }, 1);
  }
  static \u0275fac = function AutofocusDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AutofocusDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AutofocusDirective, selectors: [["", "autofocus", ""]] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutofocusDirective, [{
    type: Directive,
    args: [{ selector: "[autofocus]" }]
  }], null, null);
})();

export {
  AutofocusDirective
};
//# debugId=d3d6e5ad-5dd8-5e22-8bd0-6d93a1d0fb91
//# sourceMappingURL=chunk-XJZPKTRL.js.map
