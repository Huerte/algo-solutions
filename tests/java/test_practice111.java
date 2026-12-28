import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

public class test_practice111 {
    private static String runMain(String input) {
        InputStream originalIn = System.in;
        PrintStream originalOut = System.out;
        ByteArrayOutputStream outContent = new ByteArrayOutputStream();

        try {
            System.setIn(new ByteArrayInputStream(input.getBytes(StandardCharsets.UTF_8)));
            System.setOut(new PrintStream(outContent, true, StandardCharsets.UTF_8));
            practice111.main(new String[]{});
            return outContent.toString(StandardCharsets.UTF_8);
        } finally {
            System.setIn(originalIn);
            System.setOut(originalOut);
        }
    }

    private static void assertOutput(String input, String expectedLine, String testName) {
        String output = runMain(input);
        String[] lines = output.trim().split("\\R");
        String actualLine = lines[lines.length - 1].trim();
        if (!actualLine.equals(expectedLine)) {
            throw new AssertionError(testName + " failed: expected '" + expectedLine + "' but got '" + actualLine + "'");
        }
    }

    public static void main(String[] args) {
        assertOutput("4\n1 2 3 4\n", "24 12 8 6", "basic positive numbers");
        assertOutput("5\n-1 1 0 -3 3\n", "0 0 9 0 0", "array with zero and negatives");
        assertOutput("2\n5 10\n", "10 5", "two elements");
        System.out.println("All tests passed for practice111!");
    }
}
