import { useState } from "react";
import { useKindeAuth } from "@kinde-oss/kinde-auth-react";
import { LogoutLink, PortalLink } from "@kinde-oss/kinde-auth-react/components";
import Organizations from "./Organizations";

export default function LoggedIn() {
  const { user } = useKindeAuth();
  // Fall back to the user's initials when there is no picture or it fails to load.
  const [pictureFailed, setPictureFailed] = useState(false);

  return (
    <>
      <header>
        <nav className="nav container">
          <h1 className="text-display-3">KindeAuth</h1>
          <div className="profile-blob">
            {user?.picture && !pictureFailed ? (
              <img
                className="avatar"
                src={user.picture}
                alt=""
                onError={() => setPictureFailed(true)}
              />
            ) : (
              <div className="avatar text-heading-2" aria-hidden="true">
                {user?.givenName?.[0]}
                {user?.familyName?.[0]}
              </div>
            )}
            <div>
              <p className="text-heading-2">
                {user?.givenName} {user?.familyName}
              </p>
              <ul className="c-user-menu">
                <li>
                  <PortalLink>Account</PortalLink>
                </li>
                <li>
                  <LogoutLink className="text-subtle">Sign out</LogoutLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <div className="container">
          <div className="card start-hero">
            <p className="text-body-2 start-hero-intro">Woohoo!</p>
            <p className="text-display-2">
              Your authentication is all sorted.
              <br />
              Build the important stuff.
            </p>
          </div>
          <Organizations />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <strong className="text-heading-2">KindeAuth</strong>
          <p className="footer-tagline text-body-3">
            Visit our{" "}
            <a className="link" href="https://kinde.com/docs">
              help center
            </a>
          </p>

          <small className="text-subtle">
            © 2026 KindeAuth, Inc. All rights reserved
          </small>
        </div>
      </footer>
    </>
  );
}
