import { App } from 'vue';
export declare const RuButton: {
    new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        type?: "primary" | "success" | "warning" | "danger" | "info" | "default";
        size?: "large" | "default" | "small";
        plain?: boolean;
        round?: boolean;
        disabled?: boolean;
    }> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {
        type: "primary" | "success" | "warning" | "danger" | "info" | "default";
        size: "large" | "default" | "small";
        plain: boolean;
        round: boolean;
        disabled: boolean;
    }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, HTMLButtonElement, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        type?: "primary" | "success" | "warning" | "danger" | "info" | "default";
        size?: "large" | "default" | "small";
        plain?: boolean;
        round?: boolean;
        disabled?: boolean;
    }> & Readonly<{}>, {}, {}, {}, {}, {
        type: "primary" | "success" | "warning" | "danger" | "info" | "default";
        size: "large" | "default" | "small";
        plain: boolean;
        round: boolean;
        disabled: boolean;
    }>;
    __isFragment?: never;
    __isTeleport?: never;
    __isSuspense?: never;
} & import('vue').ComponentOptionsBase<Readonly<{
    type?: "primary" | "success" | "warning" | "danger" | "info" | "default";
    size?: "large" | "default" | "small";
    plain?: boolean;
    round?: boolean;
    disabled?: boolean;
}> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {
    type: "primary" | "success" | "warning" | "danger" | "info" | "default";
    size: "large" | "default" | "small";
    plain: boolean;
    round: boolean;
    disabled: boolean;
}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
    $slots: {
        default?(_: {}): any;
    };
}) & {
    install(app: App): void;
};
export default RuButton;
