import React from "react";

const teamMembers = [
    {
        name: "Percy Conde",
        role: "Desarrollador Frontend",
        img: "/percy.jpg",
    },
    {
        name: "Brayan Cardenas",
        role: "Desarrollador Backend",
        img: "/brayan.png",
    },
    {
        name: "David Salvatierra",
        role: "Diseñador UX/UI",
        img: "/david.png",
    },
];

export default function Nosotros() {
    return (
        <section className="py-24 bg-black">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Sobre Nosotros</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Somos un equipo apasionado por la tecnología, enfocados en crear soluciones innovadoras y de alta calidad para nuestros clientes.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {teamMembers.map((member) => (
                        <div key={member.name} className="text-center space-y-4">
                            <div className="relative mx-auto w-32 h-32 rounded-full overflow-hidden border-2 border-gray-600">
                                <img
                                    src={member.img}
                                    alt={`Foto de ${member.name}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                                <p className="text-gray-400">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}