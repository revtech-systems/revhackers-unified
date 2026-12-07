export interface ClientLogo {
    src: string;
    name: string;
    /** Logotipo claro demais para fundo branco: força versão escura. */
    dark?: boolean;
}

// Logos de clientes já exibidos no site (mesma lista da seção de parceiros).
export const CLIENT_LOGOS: readonly ClientLogo[] = [
    { src: '/uploads/aada4820-3f12-4185-9af6-811f30795a93.png', name: 'Heineken' },
    { src: '/uploads/lindoya-logo.png', name: 'Lindoya' },
    { src: '/uploads/e0d3d03b-c1d5-4a6e-9a61-3a1c2a707b5f.png', name: 'FMU' },
    { src: '/uploads/f5e74a47-fc77-4b34-970e-e839080310fd.png', name: 'Anhembi Morumbi' },
    { src: '/uploads/cruzeiro-site-dark.svg', name: 'Cruzeiro do Sul' },
    { src: '/uploads/6c09375e-5298-4672-9226-27eb60a6b038.png', name: 'Agence' },
    { src: '/uploads/oftw/694c77062fe4f1854fadf797.svg', name: 'BLDN' },
    { src: '/uploads/fn/idee.png', name: 'Idee Seguros' },
    { src: '/uploads/emagrecentro-logo-new.png', name: 'Emagrecentro' },
    { src: '/uploads/bt-logo-new.png', name: 'BT' },
    { src: '/uploads/tegra-logo-new.png', name: 'Tegra' },
    { src: '/uploads/tikpag-logo-final.png', name: 'Tikpag' },
    { src: '/uploads/oftw/694c76cfe889d38ced51667d.png', name: 'Placlux' },
    { src: '/uploads/a05718ad-1822-4102-909a-7e86af151e98.png', name: 'ENICS' },
];
