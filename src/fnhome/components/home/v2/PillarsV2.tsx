import React from 'react';
import { PILLARS } from './PillarsV2.data';
import { PillarTemplate } from './PillarTemplate';

/** Três pilares com o mesmo molde; só tom, lado e conteúdo variam. */
export const PillarsV2: React.FC = () => (
    <>
        {PILLARS.map((pillar) => (
            <PillarTemplate key={pillar.id} pillar={pillar} />
        ))}
    </>
);

