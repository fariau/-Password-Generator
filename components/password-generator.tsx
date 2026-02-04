"use client";

import { useState, ChangeEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export default function PasswordGenerator() {
  const [length, setLength] = useState<number>(16);
  const [uppercase, setUppercase] = useState<boolean>(true);
  const [lowercase, setLowercase] = useState<boolean>(true);
  const [numbers, setNumbers] = useState<boolean>(true);
  const [symbols, setSymbols] = useState<boolean>(true);
  const [password, setPassword] = useState<string>("");

  const generatePassword = () => {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const nums = "0123456789";
    const sym = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let chars = "";
    if (uppercase) chars += upper;
    if (lowercase) chars += lower;
    if (numbers) chars += nums;
    if (symbols) chars += sym;

    if (!chars) {
      alert("Please select at least one option!");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(result);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Password copied!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="space-y-6 p-6">
          <h1 className="text-2xl font-bold text-center">
            🔐 Password Generator
          </h1>

          <div className="space-y-2">
            <Label>Password Length</Label>
            <Input
              type="number"
              min={4}
              max={50}
              value={length}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setLength(Number(e.target.value))
              }
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox checked={uppercase} onCheckedChange={(v) => setUppercase(Boolean(v))} />
              <Label>Include Uppercase</Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox checked={lowercase} onCheckedChange={(v) => setLowercase(Boolean(v))} />
              <Label>Include Lowercase</Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox checked={numbers} onCheckedChange={(v) => setNumbers(Boolean(v))} />
              <Label>Include Numbers</Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox checked={symbols} onCheckedChange={(v) => setSymbols(Boolean(v))} />
              <Label>Include Symbols</Label>
            </div>
          </div>

          <Button className="w-full" onClick={generatePassword}>
            Generate Password
          </Button>

          {password && (
            <div className="space-y-2">
              <Input readOnly value={password} />
              <Button variant="outline" className="w-full" onClick={copyPassword}>
                Copy Password
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
