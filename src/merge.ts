export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {

    const mergedArray: number[] = [];
    let i = 0;
    let j = collection_2.length - 1; // DESC -> ASC
    let k = 0;

    while (i < collection_1.length || j >= 0 || k < collection_3.length) {

        const val1 = collection_1[i] ?? Infinity;
        const val2 = collection_2[j] ?? Infinity;
        const val3 = collection_3[k] ?? Infinity;

        if (val1 <= val2 && val1 <= val3) {
            mergedArray.push(val1);
            i++;
        } else if (val2 <= val1 && val2 <= val3) {
            mergedArray.push(val2);
            j--;
        } else {
            mergedArray.push(val3);
            k++;
        }

    }

    return mergedArray;
}
