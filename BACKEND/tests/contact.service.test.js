const contactService = require("../services/contact.service");
const contactRepo = require("../repositories/contact.repository");

jest.mock("../repositories/contact.repository");

beforeAll(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("Contact Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("create", () => {
    it("should create a contact with userId", async () => {
      const data = { nom: "Alice", email: "alice@test.com" };
      const userId = 1;
      const savedContact = { id: 10, ...data, utilisateurId: userId };

      contactRepo.create.mockResolvedValue(savedContact);

      const result = await contactService.create(data, userId);

      expect(contactRepo.create).toHaveBeenCalledWith({
        ...data,
        utilisateurId: userId
      });
      expect(result).toEqual(savedContact);
    });
  });

  describe("getAll", () => {
    it("should return all contacts", async () => {
      const contacts = [{ id: 1 }, { id: 2 }];
      contactRepo.findAll.mockResolvedValue(contacts);

      const result = await contactService.getAll();

      expect(contactRepo.findAll).toHaveBeenCalled();
      expect(result).toEqual(contacts);
    });
  });

  describe("getById", () => {
    it("should return contact by id", async () => {
      const contact = { id: 1, nom: "Bob" };
      contactRepo.findById.mockResolvedValue(contact);

      const result = await contactService.getById(1);

      expect(contactRepo.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(contact);
    });
  });

  describe("update", () => {
    it("should update a contact", async () => {
      const updated = { id: 1, nom: "Charlie" };
      contactRepo.update.mockResolvedValue(updated);

      const result = await contactService.update(1, { nom: "Charlie" });

      expect(contactRepo.update).toHaveBeenCalledWith(1, { nom: "Charlie" });
      expect(result).toEqual(updated);
    });
  });

  describe("delete", () => {
    it("should delete a contact", async () => {
      contactRepo.delete.mockResolvedValue(true);

      const result = await contactService.delete(1);

      expect(contactRepo.delete).toHaveBeenCalledWith(1);
      expect(result).toBe(true);
    });
  });

  describe("getByUserId", () => {
    it("should return contacts by userId", async () => {
      const contacts = [{ id: 1, utilisateurId: 2 }];
      contactRepo.findByUserId.mockResolvedValue(contacts);

      const result = await contactService.getByUserId(2);

      expect(contactRepo.findByUserId).toHaveBeenCalledWith(2);
      expect(result).toEqual(contacts);
    });
  });
});
