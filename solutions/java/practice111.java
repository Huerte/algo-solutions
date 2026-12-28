// Problem: Product of Array Except Self
// Source: https://leetcode.com/problems/product-of-array-except-self/
// Difficulty: Medium
// Topic: Arrays, Prefix Sum
// Note: Combine the products to the left and right of each index without division.
// Time Complexity: O(n)
// Space Complexity: O(1) (excluding the input and output arrays)

import java.util.Scanner;

public class practice111 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter the number of elements: ");
        int n = scanner.nextInt();

        System.out.println("Enter " + n + " elements:");
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = scanner.nextInt();
        }

        int[] res = new int[n];
        for (int i = 0; i < n; i++) {
            res[i] = 1;
        }

        int prefix = 1;
        for (int i = 0; i < n; i++) {
            res[i] = prefix;
            prefix *= arr[i];
        }

        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suffix;
            suffix *= arr[i];
        }

        System.out.println("Product array is:");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                sb.append(" ");
            }
            sb.append(res[i]);
        }
        System.out.println(sb.toString());

        scanner.close();
    }
}
