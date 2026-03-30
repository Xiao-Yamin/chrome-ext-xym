const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: {
    content: './src/content/content.js',
    background: './src/background/background.js',
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: false,
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'src/popup', to: 'popup' },
        { from: 'src/content/content.css', to: 'content.css' },
        { from: 'icons', to: 'icons' },
        { from: 'manifest.json', to: 'manifest.json' },
      ],
    }),
  ],
};
