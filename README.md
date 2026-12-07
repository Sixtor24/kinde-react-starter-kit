# Kinde Starter Kit - React

## Register an account on Kinde

To get started set up an account on [Kinde](https://app.kinde.com/register).

## Setup your local environment

Clone this repo and install dependencies by running `pnpm install`

Make a copy of `.env_sample` and name it simply `.env`. Set the following values from the Kinde `Settings -> Applications -> Frontend app` page.

- `VITE_KINDE_CLIENT_ID` with the `Client ID` value
- `VITE_KINDE_DOMAIN` with the `Domain` value

e.g

```
VITE_KINDE_CLIENT_ID=<your_kinde_client_id>
VITE_KINDE_DOMAIN=https://<your_kinde_subdomain>.kinde.com
```

## Set your Callback and Logout URLs

Your user will be redirected to Kinde to authenticate. After they have logged in or registered they will be redirected back to your React application.

You need to specify in Kinde which url you would like your user to be redirected to in order to authenticate your app.

On the `Settings -> Applications -> Frontend app` page set `Allowed callback URLs` to `http://localhost:3000`

> Important! This is required for your users to successfully log in to your app.

You will also need to set the url they will be redirected to upon logout. Set the ` Allowed logout redirect URLs` to http://localhost:3000.

## Start your app

Run `pnpm start` in a terminal and navigate to `http://localhost:3000`.

Click on `Sign up` and register your first user for your business!

## View users in Kinde

If you navigate to the "Users" page within Kinde you will see your newly registered user there. 🚀

## Backend: list organizations with the Kinde Management API

This kit includes a small Express backend (`server/index.js`) with one endpoint, `GET /api/organizations`. It:

1. Verifies the signed-in user's Kinde access token (signature, issuer and expiry) using your Kinde JWKS.
2. Requests a machine-to-machine (M2M) token with the client credentials flow.
3. Calls `GET /api/v1/organizations` on the Kinde Management API and returns the result.

The M2M client secret stays on the server. The React app only sends the user's access token.

### Set up the M2M application

1. In Kinde, select `Add application`, give it a name and choose `Machine to machine (M2M)`.
2. Open the application's `APIs` page, select the three dots next to `Kinde Management API` and choose `Authorize application`.
3. Select the three dots again, choose `Manage scopes` and enable `read:organizations`.
4. Copy the application's `Client ID` and `Client secret` into `.env`:

```
KINDE_M2M_CLIENT_ID=<your_m2m_client_id>
KINDE_M2M_CLIENT_SECRET=<your_m2m_client_secret>
```

### Run it

The backend needs Node.js 20.6 or later. Use two terminals:

```
pnpm server
pnpm start
```

Sign in at `http://localhost:3000` and select `Load organizations`. The React app calls the backend through the Vite proxy (`/api` to `http://localhost:3001`).
