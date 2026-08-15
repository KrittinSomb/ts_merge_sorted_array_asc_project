import { merge } from "../src/merge";
import { expect, test, describe } from "bun:test";

describe("Merge", () => {
    test("Test Case 1: Normal Inputs", () => {
        const collection_1 = [0, 1, 2, 3];
        const collection_2 = [6, 5, 4];
        const collection_3 = [7, 8, 9];
        const expected = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 2: One Array is Empty", () => {
        const collection_1 = [1, 2, 3];
        const collection_2: number[] = [];
        const collection_3 = [7, 8, 9];
        const expected = [1, 2, 3, 7, 8, 9];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 3: Duplicates Input", () => {
        const collection_1 = [1, 3, 5];
        const collection_2 = [4, 4, 2];
        const collection_3 = [1, 6, 6];
        const expected = [1, 1, 2, 3, 4, 4, 5, 6, 6];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    // เผื่อไว้ก่อนเฉย
    test("Test Case 4: Negative Numbers Input", () => {
        const collection_1 = [-5, -3, -1];
        const collection_2 = [4, 2, 0];
        const collection_3 = [-6, -4, -1];
        const expected = [-6, -5, -4, -3, -1, -1, 0, 2, 4];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 5: All Arrays Empty", () => {
        const collection_1: number[] = [];
        const collection_2: number[] = [];
        const collection_3: number[] = [];
        const expected: number[] = [];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 6: Only Collection 2 Has Data", () => {
        const collection_1: number[] = [];
        const collection_2 = [5, 3, 1];
        const collection_3: number[] = [];
        const expected = [1, 3, 5];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 7: Only Collection 3 Has Data", () => {
        const collection_1: number[] = [];
        const collection_2: number[] = [];
        const collection_3 = [2, 4, 6];
        const expected = [2, 4, 6];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 8: Different Size Arrays", () => {
        const collection_1 = [1];
        const collection_2 = [8, 6, 4, 2];
        const collection_3 = [3, 7];
        const expected = [1, 2, 3, 4, 6, 7, 8];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

    test("Test Case 9: All Same Values", () => {
        const collection_1 = [1, 1];
        const collection_2 = [1, 1];
        const collection_3 = [1, 1];
        const expected = [1, 1, 1, 1, 1, 1];
        expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
    });

});