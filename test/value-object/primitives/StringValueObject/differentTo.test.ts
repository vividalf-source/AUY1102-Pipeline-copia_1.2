import FirstName from '../../../../test/value-object/primitives/StringValueObject/__mocks__/FirstName';

let firstName: FirstName;
let name: string;

describe('StringValueObject', () => {
  beforeEach(() => {
    name = 'Vicente';
  });

  describe('different to', () => {
    it('should return "true" if the values are different', () => {
      firstName = new FirstName('Pedro');
      const expected = firstName.differentTo(name);

      expect(expected).toBe(true);
    });

    it('should return "false" if the values are not different', () => {
      firstName = new FirstName(name);
      const expected = firstName.differentTo(name);

      expect(expected).toBe(false);
    });
  });
});
