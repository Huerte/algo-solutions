public class test_practice10 {
    public static void main(String[] args) {
        Solution solution = new Solution();

        check("interior pivot", solution.pivotIndex(new int[] {1, 7, 3, 6, 5, 6}), 3);
        check("negative numbers", solution.pivotIndex(new int[] {-3, 1, -2, -1}), 1);
        check("no pivot", solution.pivotIndex(new int[] {1, 2, 3}), -1);
        check("first index", solution.pivotIndex(new int[] {2, 1, -1}), 0);
        check("last index", solution.pivotIndex(new int[] {-1, 1, 5}), 2);
        check("single element", solution.pivotIndex(new int[] {7}), 0);
        check("leftmost of several pivots", solution.pivotIndex(new int[] {0, 0, 0}), 0);
        check("empty array", solution.pivotIndex(new int[] {}), -1);
        check("sum exceeds int range",
                solution.pivotIndex(new int[] {7, Integer.MAX_VALUE, Integer.MAX_VALUE, 2}), -1);

        System.out.println("OK");
    }

    private static void check(String label, int actual, int expected) {
        if (actual != expected) {
            throw new AssertionError(label + ": expected " + expected + " but got " + actual);
        }
    }
}
