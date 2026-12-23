export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    }

    if (data.gender === 'male' && !('income' in data)) {
        data.income = 100000;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    return [
        ...new Set([
            ...Object.keys(obj1),
            ...Object.keys(obj2),
            ...Object.keys(obj3),
        ]),
    ].sort();
}

export function objectClone(obj, count) {
    return Array.from({ length: count }, (_, index) => ({
        ...structuredClone(obj),
        id: index,
    }));
}
