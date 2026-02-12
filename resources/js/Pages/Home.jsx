import React, { useRef } from 'react';
import { Head, Link } from "@inertiajs/react";

import Hero from "../Components/Sections/Hero";


import MainLayout from "../Layouts/MainLayout";

export default function Home() {

    const productsRef = useRef < HTMLDivElement > (null);


    const scrollToProducts = () => {
        productsRef.current?.scrollIntoView({ behavior: "smooth" });
    };



    return (
        <>
            <Head title="Accueil - Mid Box / Mid Map" />

            <Hero onScrollToProducts={scrollToProducts} />
        </>
    );
}

Home.layout = (page) => <MainLayout>{page}</MainLayout>;
