import type { AsyncFunction, Builder, Function } from '../index';

describe('public type contracts', () => {
	it('supports synchronous and asynchronous builders', async () => {
		const sync: Builder<number> = { build: () => 42 };
		const asyncBuilder: Builder<number> = { build: async () => 43 };
		expect(sync.build()).toBe(42);
		await expect(asyncBuilder.build()).resolves.toBe(43);
	});

	it('infers argument and return types from the supplied arity', async () => {
		const zero: Function<string> = () => 'hello';
		const join: Function<string, number, string> = (s, n) => s.repeat(n);
		const length: AsyncFunction<string, number> = async s => s.length;
		expect(join(zero(), 2)).toBe('hellohello');
		await expect(length(zero())).resolves.toBe(5);
	});
});
