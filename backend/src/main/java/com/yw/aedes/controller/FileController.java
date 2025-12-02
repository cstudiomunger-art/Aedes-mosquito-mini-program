package com.yw.aedes.controller;

import com.yw.aedes.dto.response.CosStsResponse;
import com.yw.aedes.service.IFileService;
import com.yw.aedes.utils.CommonResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * File Controller
 * 
 * @author yw
 */
@RestController
@RequestMapping("/api/v1/files")
@RequiredArgsConstructor
public class FileController {

    private final IFileService fileService;

    /**
     * Get COS STS credentials
     */
    @GetMapping("/cos/sts")
    public CommonResponseUtil.CommonResponse<CosStsResponse> getCosSts() {
        CosStsResponse sts = fileService.getCosSts();
        return CommonResponseUtil.success(sts);
    }
}

