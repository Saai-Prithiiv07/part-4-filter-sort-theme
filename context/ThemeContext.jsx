import { createContext, useState, useContext, useEffect } from 'react'

// 1. create the context with createContext()
const ThemeContext = createContext()

// 2. export the provider
export function ThemeProvider({ children }) {
  // 3. declare theme state — start with 'light'
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    // 4. toggle between 'light' and 'dark'
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  useEffect(() => {
    // 5. update document.body.setAttribute('data-theme', ...)
    //    remove the attribute when switching back to light
    if (theme === 'dark') {
      document.body.setAttribute('data-theme', 'dark')
    } else {
      document.body.removeAttribute('data-theme')
    }
  }, [theme])

  // 6. return the context Provider wrapping {children}
  //    pass { theme, toggleTheme } as the value prop
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 7. export a useTheme custom hook that calls useContext
//    so components don't need to import the context directly
export function useTheme() {
  return useContext(ThemeContext)
}