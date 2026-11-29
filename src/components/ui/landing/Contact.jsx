import React, { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "../../../contexts/LanguageContext";
import { companyInfo, submitContactForm } from "../../../mock";
import { Card, CardContent, CardHeader, CardTitle } from "../../card";
import { Button } from "../../button";
import { Input } from "../../input";
import { Label } from "../../label";
import { Textarea } from "../../textarea";

const Contact = () => {
    const { t } = useLanguage();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);

        try {
        await submitContactForm(formData);

        toast.success(t.contact.success);

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
        });
        } catch (error) {
        console.error(error);

        toast.error("Failed to send message.");
        } finally {
        setIsSubmitting(false);
        }
    };

    return (
        <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
        >
        <div className="max-w-3xl mx-auto">

            <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
                {t.contact.title}
            </h2>

            <p className="mt-4 text-gray-500">
                {t.contact.subtitle}
            </p>
            </div>

            <Card>

            <CardHeader>
                <CardTitle>
                {companyInfo.name}
                </CardTitle>
            </CardHeader>

            <CardContent>

                <form
                onSubmit={handleSubmit}
                className="space-y-6"
                >

                <div>
                    <Label>{t.contact.name}</Label>

                    <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <Label>Email</Label>

                    <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <Label>{t.contact.phone}</Label>

                    <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <Label>{t.contact.message}</Label>

                    <Textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    />
                </div>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white"
                >
                    {isSubmitting
                    ? t.contact.sending
                    : t.contact.send}
                </Button>

                </form>

            </CardContent>

            </Card>

        </div>
        </section>
    );
};

export default Contact;