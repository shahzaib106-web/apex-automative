import type { Config } from 'tailwindcss';
export default {content:['./src/**/*.{ts,tsx}'],corePlugins:{preflight:false},theme:{extend:{colors:{navy:'#101C2B',accent:'#CC1028',mist:'#F2F4F6',muted:'#596573'},maxWidth:{site:'1240px'},fontFamily:{sans:['Arial','Helvetica','sans-serif']}}},plugins:[]} satisfies Config;
