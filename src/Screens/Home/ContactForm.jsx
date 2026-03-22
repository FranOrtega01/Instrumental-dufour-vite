import React, { useState } from "react";
import config from "../../config/config";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { openNotificationWithIcon, TYPE } from "../../Components/notification-toast/NotificationToast";

const EMPTY = { name: '', email: '', number: '', enterprise: '', subject: '', message: '' };

export const ContactForm = () => {
    const [loading, setLoading] = useState(false);
    const [fields, setFields] = useState(EMPTY);
    const { executeRecaptcha } = useGoogleReCaptcha();

    const onChange = (field) => (e) => setFields(prev => ({ ...prev, [field]: e.target.value }));

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!executeRecaptcha) return;
            setLoading(true);
            const token = await executeRecaptcha();
            if (!token) { setLoading(false); return; }

            const response = await fetch(`${config.backURL}/send`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...fields, token }),
            });

            const json = await response.json();
            openNotificationWithIcon(TYPE.SUCCESS, json.message);
            setFields(EMPTY);
        } catch {
            openNotificationWithIcon(TYPE.ERROR, "Something went wrong! Please try again later or send an email manually.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="col-xxl-8 col-xl-8 col-lg-10 col-12">
            <h3 className="text-center">Have any specific question?</h3>
            <div className="cardContact col-10">
                <form id="contactForm" className="card-form row" onSubmit={onSubmit}>

                    <div className="input col-sm-6 col-12" id="name">
                        <input type="text" className="input-field text-secondary" name="name" value={fields.name} onChange={onChange('name')} placeholder=" " required />
                        <label className="input-label">Full name</label>
                    </div>

                    <div className="input col-sm-6 col-12" id="email">
                        <input type="email" className="input-field text-secondary" name="email" value={fields.email} onChange={onChange('email')} placeholder=" " required />
                        <label className="input-label">Email</label>
                    </div>

                    <div className="input col-sm-6 col-12" id="number">
                        <input type="text" className="input-field text-secondary" name="number" value={fields.number} onChange={onChange('number')} placeholder=" " />
                        <label className="input-label">Cellphone</label>
                    </div>

                    <div className="input col-sm-6 col-12" id="enterprise">
                        <input type="text" className="input-field text-secondary" name="enterprise" value={fields.enterprise} onChange={onChange('enterprise')} placeholder=" " />
                        <label className="input-label">Enterprise</label>
                    </div>

                    <div className="input col-12 col-sm-4" id="subject">
                        <input type="text" className="input-field text-secondary" name="subject" value={fields.subject} onChange={onChange('subject')} placeholder=" " required />
                        <label className="input-label">Subject</label>
                    </div>

                    <div className="input col-12" id="message">
                        <textarea className="input-field text-secondary" name="message" value={fields.message} onChange={onChange('message')} placeholder=" " required />
                        <label className="input-label">Message</label>
                    </div>

                    <div className="action col-12" id="submit">
                        <input
                            type="submit"
                            className="action-button"
                            disabled={loading}
                            value={loading ? "Sending... Please wait." : "Send"}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};
