import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Rocket, Zap, Palette, Code } from "lucide-react";

function App() {
  const [count, setCount] = useState(0);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Vite",
      description: "Lightning-fast HMR and optimized builds",
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "React 18",
      description: "Modern React with hooks and concurrent features",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Tailwind CSS",
      description: "Utility-first CSS framework for rapid UI development",
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "shadcn/ui",
      description: "Beautiful, accessible components built with Radix UI",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            Your Frontend Template
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A modern React starter with Vite, Tailwind CSS, and shadcn/ui
            components
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
            <Rocket className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-900 dark:text-blue-100">
              Replace this template with your own components and start building
              amazing UIs!
            </AlertDescription>
          </Alert>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg text-white">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <CardTitle>Interactive Counter Demo</CardTitle>
            <CardDescription>
              Test the reactivity with this simple counter
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-6xl font-bold text-blue-600 dark:text-blue-400">
              {count}
            </div>
            <div className="flex gap-2 justify-center">
              <Button
                onClick={() => setCount(count + 1)}
                className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
              >
                Increment
              </Button>
              <Button variant="outline" onClick={() => setCount(0)}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-12 text-sm text-slate-500 dark:text-slate-400">
          <p>
            Edit{" "}
            <code className="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded">
              src/App.tsx
            </code>{" "}
            to customize this template
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
