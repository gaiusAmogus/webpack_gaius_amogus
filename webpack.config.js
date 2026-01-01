// npm run dev - development
// npm run build - production

const path = require("path");
const TerserJSPlugin = require("terser-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const BrowserSyncPlugin = require("browser-sync-webpack-plugin");
const autoprefixer = require("autoprefixer");

const isProd = process.env.NODE_ENV === "production";

module.exports = {
    entry: "./src/js/index.js",
    output: {
        path: path.resolve(__dirname, "./assets/js"),
        filename: isProd ? "[name].[contenthash].js" : "main.js",
        clean: true,
    },
    module: {
        rules: [
        {
            test: /\.css$/i,
            use: [
            {
                loader: MiniCssExtractPlugin.loader,
                options: { publicPath: "../" }, 
            },
            {
                loader: "css-loader",
                options: { sourceMap: !isProd },
            },
            ],
        },
        {
            test: /\.s[ac]ss$/i,
            use: [
            { loader: MiniCssExtractPlugin.loader, options: { publicPath: "../" } },
            { loader: "css-loader", options: { url: false, sourceMap: !isProd } },
            {
                loader: "postcss-loader",
                options: {
                postcssOptions: { plugins: [autoprefixer()] },
                sourceMap: !isProd,
                },
            },
            { loader: "sass-loader", options: { sourceMap: !isProd } },
            ],
        },
        {
            test: /\.m?js$/,
            exclude: /(node_modules|bower_components)/,
            use: {
            loader: "babel-loader",
            options: {
                presets: ["@babel/preset-env"],
                plugins: ["@babel/plugin-proposal-object-rest-spread"],
            },
            },
        },
        {
            test: /\.(jpe?g|png|woff|woff2|eot|ttf|svg)(\?[a-z0-9=.]+)?$/,
            use: [
            {
                loader: "file-loader",
                options: { name: "[name].[ext]", outputPath: "../img/" },
            },
            ],
        },
        {
            test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/,
            use: [
            {
                loader: "file-loader",
                options: { name: "[name].[ext]", outputPath: "../webfonts" },
            },
            ],
        },
        ],
    },
    plugins: [
        new MiniCssExtractPlugin({
        filename: isProd ? "../css/[name].[contenthash].css" : "../css/style.css",
        }),
        new BrowserSyncPlugin({
        host: "localhost",
        port: 3000,
        proxy: "http://localhost/",
        files: ["*.php", "../assets/css/*.css", "../assets/js/*.js"],
        injectChanges: true,
        notify: true,
        }),
    ],
    optimization: {
        minimize: isProd,
        minimizer: isProd ? [new TerserJSPlugin({}), new CssMinimizerPlugin()] : [],
    },
    devtool: isProd ? false : "source-map",
};
