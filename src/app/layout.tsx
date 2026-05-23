import NavigatorPages from "./components/NavigatorPages";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <div className="MainContainer">
                    <h1>PokeApp</h1>
                    <NavigatorPages/>
                    {children}
                </div>
            </body>
        </html>
    );
}
