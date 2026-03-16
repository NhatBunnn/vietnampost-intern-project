import AuthProviderWrapper from "./AuthProvider/AuthProviderWrapper";
import NotificationProvider from "./NotificationProvider";
import UserProviderWrapper from "./UserProvider/UserProviderWrapper";

function GlobalProviders({ children }) {
  return (
    <NotificationProvider>
      <AuthProviderWrapper>
        <UserProviderWrapper>{children}</UserProviderWrapper>
      </AuthProviderWrapper>
    </NotificationProvider>
  );
}

export default GlobalProviders;
