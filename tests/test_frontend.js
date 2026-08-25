import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../src/context/AuthContext'
import { ThemeProvider } from '../src/context/ThemeContext'
import Button from '../src/components/common/Button'
import Card from '../src/components/common/Card'
import Input from '../src/components/common/Input'
import Badge from '../src/components/common/Badge'

function Wrapper({ children }) {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          {children}
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

describe('Common Components', () => {
  it('renders Button component', () => {
    render(<Wrapper><Button>Click me</Button></Wrapper>)
    expect(screen.getByText('Click me')).toBeDefined()
  })

  it('renders Card component', () => {
    render(<Wrapper><Card>Card content</Card></Wrapper>)
    expect(screen.getByText('Card content')).toBeDefined()
  })

  it('renders Input component', () => {
    render(<Wrapper><Input placeholder="Enter text" /></Wrapper>)
    expect(screen.getByPlaceholderText('Enter text')).toBeDefined()
  })

  it('renders Badge component', () => {
    render(<Wrapper><Badge>New</Badge></Wrapper>)
    expect(screen.getByText('New')).toBeDefined()
  })
})
