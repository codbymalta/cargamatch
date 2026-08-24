"use client";

import { useState } from "react";
import type { FreightFormData } from "./FreightPage.types";
import { Input } from "@/src/components/Input/Input";
import { Card } from "@/src/components/Card/Card";
import { StatusBadge } from "@/src/components/StatusBadge/StatusBadge";

export default function FreightPage() {
    const [formData, setFormData] = useState<FreightFormData>({
        origin: "",
        destination: "",
        cargoType: "",
        containerType: "",
        weight: 0,
        value: 0,
        deadline: "",
    });

    function updateField<K extends keyof FreightFormData>(
        field: K,
        value: FreightFormData[K],
    ) {
        setFormData((currentForm) => ({
            ...currentForm,
            [field]: value,
        }));
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        console.log("Frete preparado", formData);
    }

    return (
        <main>
            <header>
                <h1>CRIAR NOVO FRETE</h1>
                <p>CADASTRANDO NOVA ROTA LOGÍSTICA...</p>
            </header>
            
            <Card>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="origin">ORIGEM</label>
                            <Input
                                id="origin"
                                name="origin"
                                type="text"
                                placeholder="Digite a origem do frete"
                                value={formData.origin}
                                onChange={(event) =>
                                    updateField("origin", event.target.value)   
                                }
                                required
                            />
                    </div>

                    <div>
                        <label htmlFor="destination">DESTINO</label>
                        <Input
                            id="destination"
                            name="destination"
                            type="text"
                            placeholder="Digite o destino"
                            value={formData.destination}
                            onChange={(event) => 
                                updateField("destination", event.target.value)
                            }
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="cargoType">TIPO DE CARGA</label>
                        <Input
                            id="cargoType"
                            name="cargoType"
                            type="text"
                            placeholder="TIPO DA CARGA"
                            value={formData.cargoType}
                            onChange={(event) =>
                                updateField("cargoType", event.target.value)
                            }
                            required
                        />
                            {/* Restam div's para serem feitas */}
                    </div>
                </form>

            </Card>
        </main>
    );
}