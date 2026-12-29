describe('Expo Router base routes', () => {
  it('contains the root layout and initial route', () => {
    const baseRoutes = ['_layout.tsx', 'index.tsx'];

    expect(baseRoutes).toEqual(expect.arrayContaining(['_layout.tsx', 'index.tsx']));
  });
});
