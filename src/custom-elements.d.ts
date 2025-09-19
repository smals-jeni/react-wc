export {};

type SupportResponse = unknown;
type Services = unknown;

interface PssAmbRecommendationElement extends HTMLElement {
    language?: string;
    configName?: string;
    supportResponse?: SupportResponse;
    showDisclaimer?: boolean;
    showWarning?: boolean;
    showLegenda?: boolean;
    services?: Services;
}

declare global {
    interface HTMLElementTagNameMap {
        'pss-amb-recommendation': PssAmbRecommendationElement;
    }
    namespace React {
        namespace JSX {
            interface IntrinsicElements {
                'pss-amb-recommendation': React.DetailedHTMLProps<
                    React.HTMLAttributes<PssAmbRecommendationElement>,
                    PssAmbRecommendationElement
                >;
            }
        }
    }
}
