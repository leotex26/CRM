const interactionService = require("../services/interaction.service");
const interactionRepo = require("../repositories/interaction.repository");

jest.mock("../repositories/interaction.repository");

beforeAll(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("Interaction Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("create", () => {
    it("should create an interaction with userId", async () => {
      const data = { message: "Hello" };
      const userId = 1;
      const savedInteraction = { id: 10, ...data, utilisateurId: userId };

      interactionRepo.create.mockResolvedValue(savedInteraction);

      const result = await interactionService.create(data, userId);

      expect(interactionRepo.create).toHaveBeenCalledWith({
        ...data,
        utilisateurId: userId
      });
      expect(result).toEqual(savedInteraction);
    });
  });

  describe("getAll", () => {
    it("should return all interactions", async () => {
      const interactions = [{ id: 1 }, { id: 2 }];
      interactionRepo.findAll.mockResolvedValue(interactions);

      const result = await interactionService.getAll();

      expect(interactionRepo.findAll).toHaveBeenCalled();
      expect(result).toEqual(interactions);
    });
  });

  describe("getById", () => {
    it("should return interaction by id", async () => {
      const interaction = { id: 1, message: "Test" };
      interactionRepo.findById.mockResolvedValue(interaction);

      const result = await interactionService.getById(1);

      expect(interactionRepo.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(interaction);
    });
  });

  describe("getByContact", () => {
    it("should return interactions by contactId", async () => {
      const interactions = [{ id: 1, contactId: 2 }];
      interactionRepo.findByContact.mockResolvedValue(interactions);

      const result = await interactionService.getByContact(2);

      expect(interactionRepo.findByContact).toHaveBeenCalledWith(2);
      expect(result).toEqual(interactions);
    });
  });

  describe("update", () => {
    it("should update an interaction", async () => {
      const updated = { id: 1, message: "Updated" };
      interactionRepo.update.mockResolvedValue(updated);

      const result = await interactionService.update(1, { message: "Updated" });

      expect(interactionRepo.update).toHaveBeenCalledWith(1, { message: "Updated" });
      expect(result).toEqual(updated);
    });
  });

  describe("delete", () => {
    it("should delete an interaction", async () => {
      interactionRepo.delete.mockResolvedValue(true);

      const result = await interactionService.delete(1);

      expect(interactionRepo.delete).toHaveBeenCalledWith(1);
      expect(result).toBe(true);
    });
  });
});
