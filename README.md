# I Rent U Rent — Portfolio Website

Public marketing and listings website for **I Rent U Rent**, a residential rental portfolio operator serving Montgomery and Chester County, PA (Pottstown, Bridgeport, Phoenixville, Spring City, Coatesville, and Downingtown).

## Tech Stack
- **Frontend**: React 18, React Router v6, Tailwind CSS, Vite
- **Backend**: Node.js, Express, REST API
- **Database**: PostgreSQL using `schema_and_seed.sql` and parameterized SQL queries

## Design Tokens & Brand Palette
- `Slate` `#2C3A42`: Headers, navigation, dark card sections
- `Barn Red` `#A13D2C`: Accent CTAs & Available status pill
- `Sage Green` `#6E8566`: Secondary status badges & specs
- `Limestone` `#F1EFE8`: Base background
- `Ink` `#20242A`: Body text typography

## Data Assets Included
- `schema_and_seed.sql`: Complete PostgreSQL schema, `available_properties` view, and seed statements for all 65 portfolio properties.
- `properties_cleaned.csv`: Flat CSV reference of portfolio data.

## API Endpoints
- `GET /api/properties`: Full portfolio listing with query parameters (`status`, `city`, `type`, `minBeds`, `maxRent`, `search`, `page`, `limit`).
- `GET /api/properties/available`: Shortcut for active available listings (`status IN ('Available', 'Listed for Rent')`).
- `GET /api/properties/:id`: Single property details.
- `GET /api/properties/stats`: Live aggregate statistics.
- `GET /api/cities`: Distinct list of portfolio towns.

## Getting Started

### 1. Install Dependencies
```bash
# Server dependencies
cd server
npm install

# Client dependencies
cd ../client
npm install
```

### 2. Run Database & Backend REST API
```bash
cd server
npm start
```
*Listens on `http://localhost:5000`*

### 3. Run Frontend Development Server
```bash
cd client
npm run dev
```
*App opens on `http://localhost:3000`*

### 4. Build Production Bundle
```bash
cd client
npm run build
```
*The Express server automatically serves the compiled `client/dist` frontend.*

## Compliance & Fair Housing
Includes standard Equal Housing Opportunity statements and logo marks, Fair Housing non-discrimination notices, and outbound Zillow verification links opening in new browser windows.
