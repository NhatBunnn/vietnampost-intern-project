import TokenProvider from "./TokenContext";

function AuthProviderWrapper({ children }) {
  return <TokenProvider>{children}</TokenProvider>;
}

export default AuthProviderWrapper;
