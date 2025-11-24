# Group Decision-Making App - Interactive Prototype

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Access the app**:
   - Open your browser and navigate to `http://localhost:3000`
   - For mobile testing, use your computer's IP address (e.g., `http://192.168.1.100:3000`) on your mobile device

## Running on Mobile Device

### Option 1: Local Network

1. Find your computer's local IP address:
   - Mac/Linux: `ifconfig` or `ip addr`
   - Windows: `ipconfig`
2. Start the dev server: `npm run dev`
3. On your mobile device, open browser and go to `http://YOUR_IP:3000`
4. Ensure both devices are on the same Wi-Fi network

### Option 2: Build and Deploy

1. Build the app: `npm run build`
2. Deploy the `dist` folder to a hosting service (Netlify, Vercel, GitHub Pages, etc.)
3. Access via the deployed URL on your mobile device

### Option 3: Video Recording

If you cannot run on a mobile device, you can:

1. Use browser developer tools to simulate mobile view (Chrome DevTools)
2. Record a screen capture video demonstrating all features
3. Include the video file with your submission
