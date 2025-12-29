"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDown, ArrowUp, Eye, Trash2 } from "lucide-react"

export default function StackVisualization() {
  const [stack, setStack] = useState<string[]>([])
  const [inputValue, setInputValue] = useState("")
  const [peekValue, setPeekValue] = useState<string | null>(null)
  const [lastOperation, setLastOperation] = useState<string>("")
  const [animatingIndex, setAnimatingIndex] = useState<number | null>(null)

  const handlePush = () => {
    if (inputValue.trim()) {
      setLastOperation("push")
      setAnimatingIndex(stack.length)
      setStack([...stack, inputValue])
      setInputValue("")
      setPeekValue(null)

      setTimeout(() => setAnimatingIndex(null), 500)
    }
  }

  const handlePop = () => {
    if (stack.length > 0) {
      setLastOperation("pop")
      setAnimatingIndex(stack.length - 1)

      setTimeout(() => {
        setStack(stack.slice(0, -1))
        setAnimatingIndex(null)
      }, 300)

      setPeekValue(null)
    }
  }

  const handlePeek = () => {
    if (stack.length > 0) {
      setLastOperation("peek")
      setPeekValue(stack[stack.length - 1])
      setAnimatingIndex(stack.length - 1)

      setTimeout(() => setAnimatingIndex(null), 1000)
    }
  }

  const handleClear = () => {
    setStack([])
    setInputValue("")
    setPeekValue(null)
    setLastOperation("")
    setAnimatingIndex(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Stack Data Structure</h1>
          <p className="text-muted-foreground">Visualize Push, Pop, and Peek operations with animations</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Controls Section */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Stack Operations</CardTitle>
              <CardDescription>LIFO (Last In, First Out) principle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter a value..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePush()}
                  className="flex-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button onClick={handlePush} disabled={!inputValue.trim()} className="w-full" variant="default">
                  <ArrowDown className="mr-2 h-4 w-4" />
                  Push
                </Button>
                <Button onClick={handlePop} disabled={stack.length === 0} className="w-full" variant="destructive">
                  <ArrowUp className="mr-2 h-4 w-4" />
                  Pop
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button onClick={handlePeek} disabled={stack.length === 0} className="w-full" variant="secondary">
                  <Eye className="mr-2 h-4 w-4" />
                  Peek
                </Button>
                <Button
                  onClick={handleClear}
                  disabled={stack.length === 0}
                  className="w-full bg-transparent"
                  variant="outline"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              </div>

              {/* Operation Info */}
              <div className="mt-6 space-y-2 rounded-lg bg-muted p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Stack Size:</span>
                  <span className="font-mono font-semibold">{stack.length}</span>
                </div>
                {peekValue && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Peek Value:</span>
                    <span className="font-mono font-semibold text-primary">{peekValue}</span>
                  </div>
                )}
                {lastOperation && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last Operation:</span>
                    <span className="font-mono font-semibold capitalize">{lastOperation}</span>
                  </div>
                )}
              </div>

              {/* Operation Descriptions */}
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-md bg-blue-50 dark:bg-blue-950/30 p-3">
                  <p className="font-semibold text-blue-900 dark:text-blue-300">Push:</p>
                  <p className="text-blue-700 dark:text-blue-400">Add element to top of stack</p>
                </div>
                <div className="rounded-md bg-red-50 dark:bg-red-950/30 p-3">
                  <p className="font-semibold text-red-900 dark:text-red-300">Pop:</p>
                  <p className="text-red-700 dark:text-red-400">Remove element from top of stack</p>
                </div>
                <div className="rounded-md bg-purple-50 dark:bg-purple-950/30 p-3">
                  <p className="font-semibold text-purple-900 dark:text-purple-300">Peek:</p>
                  <p className="text-purple-700 dark:text-purple-400">View top element without removing</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Visualization Section */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Stack Visualization</CardTitle>
              <CardDescription>
                {stack.length === 0
                  ? "Stack is empty"
                  : `${stack.length} element${stack.length !== 1 ? "s" : ""} in stack`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-end min-h-[400px] space-y-2">
                {stack.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📚</div>
                      <p>Stack is empty</p>
                      <p className="text-sm">Push some elements to get started</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-xs text-muted-foreground mb-2">↑ Top</div>
                    {[...stack].reverse().map((item, idx) => {
                      const actualIndex = stack.length - 1 - idx
                      const isAnimating = animatingIndex === actualIndex
                      const isTop = actualIndex === stack.length - 1

                      return (
                        <div
                          key={`${item}-${actualIndex}`}
                          className={`
                            w-full max-w-xs p-4 rounded-lg font-mono text-center font-semibold
                            transition-all duration-300 transform
                            ${isTop ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}
                            ${isAnimating && lastOperation === "push" ? "animate-in slide-in-from-top-5 fade-in" : ""}
                            ${isAnimating && lastOperation === "pop" ? "animate-out slide-out-to-top-5 fade-out" : ""}
                            ${isAnimating && lastOperation === "peek" ? "scale-110 ring-4 ring-primary" : ""}
                            shadow-md hover:shadow-lg
                          `}
                        >
                          <div className="text-lg">{item}</div>
                          {isTop && <div className="text-xs mt-1 opacity-75">TOP</div>}
                        </div>
                      )
                    })}
                    <div className="text-xs text-muted-foreground mt-2">↓ Bottom</div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Code Examples */}
        <Card className="mt-6 shadow-lg">
          <CardHeader>
            <CardTitle>Stack Implementation (JavaScript)</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
              <code>{`class Stack {
  constructor() {
    this.items = [];
  }
  
  // Push element to top of stack
  push(element) {
    this.items.push(element);
  }
  
  // Remove and return top element
  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }
  
  // View top element without removing
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }
  
  // Check if stack is empty
  isEmpty() {
    return this.items.length === 0;
  }
  
  // Get size of stack
  size() {
    return this.items.length;
  }
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
