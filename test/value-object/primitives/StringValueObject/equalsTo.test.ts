import FirstName from '../../../../test/value-object/primitives/StringValueObject/__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('equals to', () => {
    it('should return "true" if the values are the same', () => {
      const firstName = new FirstName('Vicente');
      const expected = firstName.equalsTo('Vicente');

      expect(expected).toBe(true);
    });

    it('should return "false" if the values are not the same', () => {
      const firstName = new FirstName('Vicente');
      const expected = firstName.equalsTo('Pedro');

      expect(expected).toBe(false);
    });
  });
});
