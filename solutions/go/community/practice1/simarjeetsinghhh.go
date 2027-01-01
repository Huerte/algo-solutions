// Note: Use a byte slice as a stack to store the expected closing bracket for each opening bracket encountered. When a closing bracket appears, verify the stack is non-empty and its top element matches, then pop it; return true only if the stack is empty at the end.

//
// Write your own solution below.
// Keep the same function or class names as solutions/go/practice1.go

func isValid(s string) bool {
	stack := make([]byte, 0, len(s))

	for i := 0; i < len(s); i++ {
		switch s[i] {
		case '(':
			stack = append(stack, ')')
		case '{':
			stack = append(stack, '}')
		case '[':
			stack = append(stack, ']')
		default:
			if len(stack) == 0 || stack[len(stack)-1] != s[i] {
				return false
			}
			stack = stack[:len(stack)-1]
		}
	}

	return len(stack) == 0
}
