import { render } from '@testing-library/react'
import Button from '..'

describe("Button", () => {
    it("renders a button", () => {
        render(<Button />)
    })
})