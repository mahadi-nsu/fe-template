import type { ReactNode } from "react";

interface LayoutProps {
  developerName: string;
  githubUsername: string;
  children: ReactNode;
}

const Layout = ({ developerName, githubUsername, children }: LayoutProps) => {
  return (
    <div className="min-h-[60vh]">
      <div>{children}</div>
      <footer className="mt-10 border-t pt-4 text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <span>Developed by {developerName}</span>
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            @{githubUsername}
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
