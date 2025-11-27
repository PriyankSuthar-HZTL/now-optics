# IRIS-UI

## Modules (Micro Frontend Applications)
1. Host (Main app) (PORT = 3000)
2. Home (PORT = 3001)
3. Patient (PORT = 3002)
4. Order (PORT = 3003)
5. Appointments (PORT = 3004)
6. Intake (PORT = 3005)
7. Managed-Care (PORT = 3006)
8. Patient-Communication (PORT = 3007)
9. Operation Command Center (PORT = 3008)
10. Setup (PORT = 3009)
11. Customer-Doctor-Support (PORT = 3010)
12. Inventory (PORT = 3011)
13. Guided-Sales (PORT = 3012)

## Note :
#### Root of the project contains environtment (.env) files for each build environment.

1. Development (.env.dev)
2. QA (.env.qa)
3. Production (.env.production)


## Steps to build each module from root directory

For example : Home module
```
cd home
// Install all dependencies
npm install

// For development run using the .env.local file
npm run dev

// For development build using the .env.dev file
npm run build:dev

// For qa build using the .env.qa file
npm run build:qa

// For production build using the .env.production file
npm run build:prod

// Each build output for any module 
// will be in the out directory of the root directory of the
// module
// Home module : /home/out
// Patient module : /patient/out

```

#### Note :
These steps can be repeated for all of the modules in the project except the assets folder at the root of the project

## For Multi Tenancy

For PEG, IRIS or any other tenant specific code needs to be served, update the tenant origin URL in the `TENANT_URL` key of `env.local` or `env.dev` file of host module as per the requirement.