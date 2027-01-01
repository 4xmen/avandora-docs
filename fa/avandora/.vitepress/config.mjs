import {defineConfig} from 'vitepress'

import {generateSidebar} from 'vitepress-sidebar'

const sections = ['01-getting-started', '02-consumer', '03-developer']

const sidebar = generateSidebar(
    sections.map((dir) => ({
        documentRootPath: '/avandora/',
        // scanStartPath: dir,
        // resolvePath: `/${dir}/`,
        useTitleFromFileHeading: true,
        useFolderTitleFromIndexFile: true,
        useFolderLinkFromIndexFile: true,
        collapsed: true,
        sortMenusByName: false,
        hyphenToSpace: true,
    }))
)
// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "Avandora v4",
    base: '/avandora-docs/fa/',
    description: "Avandora consumer & developer document",
    head: [
        // VitePress does not add the base path to head links
        ['link', {rel: 'icon', type: 'image/svg+xml', href: '/avandora-docs/fa/logo.svg'}],
        ['meta', {name: 'theme-color', content: '#098259'}],
    ],
    themeConfig: {
        logo: {src: '/logo.svg', alt: 'Avandora'},
        // https://vitepress.dev/reference/default-theme-config
        nav: [
            {text: 'Home', link: '/'},
            {text: 'Getting started', link: '/01-getting-started/'},
            {text: 'Consumer document', link: '/02-consumer/'},
            {text: 'Developer document', link: '/03-developer/'},
        ],

        sidebar,

        socialLinks: [
            {icon: 'github', link: 'https://github.com/4xmen/avandora'}
        ],

        search: {
            provider: 'local'
        }
    }
})
