package image.demo.Service;

import image.demo.Model.Image;
import image.demo.Repository.ImageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ImageService {

    @Autowired
    private ImageRepository repo;

    // Get all images
    public List<Image> getAllImages() {
        return repo.findAll();
    }

    // Save image
    public Image saveImage(Image img) {
        return repo.save(img);
    }

    // Delete image by ID
    public void deleteImageById(String id) {
        repo.deleteById(id);
    }
}
