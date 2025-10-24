export interface GuideSection {
    id: string;
    title: string;
    subsections: {
        title: string;
        description: string;
        image: string;
        alt: string;
    }[];
}

export interface Props {
    sections: GuideSection[];
}