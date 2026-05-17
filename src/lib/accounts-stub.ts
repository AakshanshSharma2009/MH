// Stub for wagmi's experimental "tempo" virtual module.
// wagmi v2.19+ uses an internal virtual module called 'accounts' for its
// tempo (experimental) connector API. Since we don't use tempo and neither
// Next.js Turbopack nor webpack can resolve virtual modules automatically,
// we provide this empty stub so the dynamic import resolves safely.
export default {};
export const accounts = {};
