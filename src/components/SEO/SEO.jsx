import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
    canonicalPath,
    commercializationSeo,
    defaultSocialAlt,
    defaultSocialImage,
    getRouteSeo,
    schemaFor,
    siteUrl,
} from '../../data/siteSeo.mjs';

const SEO = ({ title, description, type = 'website', image, imageAlt, schema: customSchema, noindex = false }) => {
    const { pathname } = useLocation();
    const path = canonicalPath(pathname);
    const canonical = `${siteUrl}${path}`;
    const routeDefaults = noindex ? null : getRouteSeo(path);
    const page = path === '/venture'
        ? commercializationSeo
        : {
            title: title || routeDefaults?.title,
            description: description || routeDefaults?.description,
            type: type || routeDefaults?.type || 'website',
            image: image || routeDefaults?.image,
            imageAlt: imageAlt || routeDefaults?.imageAlt,
        };
    const resolvedImage = noindex && !page.image ? null : (page.image || defaultSocialImage);
    const resolvedAlt = page.image ? (page.imageAlt || defaultSocialAlt) : defaultSocialAlt;
    const schema = noindex ? null : (customSchema ?? schemaFor(path));
    const imageUrl = resolvedImage ? new URL(resolvedImage, siteUrl).href : null;
    const schemaText = schema ? JSON.stringify(schema).replaceAll('<', '\\u003c') : null;

    // Replace or update existing #site-structured-data (including pre-rendered [data-seo-snapshot="true"])
    // instead of appending a duplicate script tag during hydration or animated route transitions.
    useEffect(() => {
        let cancelled = false;
        const owned = [];
        const upsertStructuredData = () => {
            const existingScripts = Array.from(document.querySelectorAll('#site-structured-data'));
            if (!schemaText) {
                existingScripts.forEach(node => node.remove());
                return;
            }
            const nextScript = document.createElement('script');
            nextScript.id = 'site-structured-data';
            nextScript.type = 'application/ld+json';
            nextScript.dataset.siteExtraSeo = 'true';
            nextScript.textContent = schemaText;
            if (existingScripts.length > 0) {
                existingScripts[0].replaceWith(nextScript);
                existingScripts.slice(1).forEach(node => node.remove());
            } else {
                document.head.appendChild(nextScript);
            }
            owned.push(nextScript);
        };

        const upsertMeta = (attrName, attrValue, content) => {
            const existing = Array.from(document.head.querySelectorAll(`meta[${attrName}="${attrValue}"]`));
            const meta = document.createElement('meta');
            meta.setAttribute(attrName, attrValue);
            meta.setAttribute('content', content);
            meta.dataset.siteExtraSeo = 'true';
            if (existing.length > 0) {
                existing[0].replaceWith(meta);
                existing.slice(1).forEach(node => node.remove());
            } else {
                document.head.appendChild(meta);
            }
            owned.push(meta);
        };

        const dedupeDescriptions = () => {
            if (cancelled) return;
            const descriptions = Array.from(document.head.querySelectorAll('meta[name="description"]'));
            if (descriptions.length > 1) {
                const helmetOwned = descriptions.filter(node => node.hasAttribute('data-rh'));
                if (helmetOwned.length > 0) {
                    descriptions.filter(node => !node.hasAttribute('data-rh')).forEach(node => node.remove());
                }
            }
        };

        upsertStructuredData();
        dedupeDescriptions();
        queueMicrotask(dedupeDescriptions);
        const dedupeTimer = setTimeout(dedupeDescriptions, 0);
        if (imageUrl) {
            const properties = {
                'og:image': imageUrl,
                'og:image:width': '1200',
                'og:image:height': '630',
                'og:image:alt': resolvedAlt,
            };
            Object.entries(properties).forEach(([property, content]) => upsertMeta('property', property, content));
            upsertMeta('name', 'twitter:image', imageUrl);
            upsertMeta('name', 'twitter:image:alt', resolvedAlt);
        }

        return () => {
            cancelled = true;
            clearTimeout(dedupeTimer);
            owned.forEach(element => {
                if (element.isConnected) element.remove();
            });
        };
    }, [schemaText, imageUrl, resolvedAlt, page.description]);

    return (
        <Helmet>
            <title>{page.title}</title>
            <meta name="description" content={page.description} />
            {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical} />}
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content={page.type} />
            <meta property="og:site_name" content="Saeed Arabha" />
            {!noindex && <meta property="og:url" content={canonical} />}
            <meta property="og:title" content={page.title} />
            <meta property="og:description" content={page.description} />
            <meta name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />
            <meta name="twitter:title" content={page.title} />
            <meta name="twitter:description" content={page.description} />
        </Helmet>
    );
};

export default SEO;
