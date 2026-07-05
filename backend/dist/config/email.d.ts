export declare const sendEmail: (options: {
    to: string;
    subject: string;
    html: string;
}) => Promise<void>;
export declare const emailTemplates: {
    verification: (name: string, token: string) => {
        subject: string;
        html: string;
    };
    resetPassword: (name: string, token: string) => {
        subject: string;
        html: string;
    };
    orderConfirmation: (name: string, orderNumber: string, total: number) => {
        subject: string;
        html: string;
    };
};
//# sourceMappingURL=email.d.ts.map