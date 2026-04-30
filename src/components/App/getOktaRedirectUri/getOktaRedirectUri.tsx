const getOktaRedirectUri = () => {
  const origin = window.location.origin;
  return `${origin}/signin/callback`;
};

export default getOktaRedirectUri;
